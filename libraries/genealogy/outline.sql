CREATE TYPE repo_type_enum AS ENUM (
    'online_platform',
    'physical_archive',
    'library',
    'church_parish',
    'civil_registry'
);

CREATE TYPE carrier_type_enum AS ENUM (
    'dgs_folder',
    'microfilm',
    'microfiche',
    'bound_volume',
    'digital_file_set',
    'cd_dvd'
);

CREATE TYPE platform_source_enum AS ENUM (
    'familysearch',
    'ancestry',
    'koha',
    'other'
);

CREATE TYPE access_level_enum AS ENUM (
    'public',
    'fs_account',
    'fhc_affiliate',
    'fsl_only',
    'paid_subscription',
    'onsite_only'
);

-- ============================================================================
-- 2. REPOSITORIES & HIERARCHICAL LOCALITIES
-- ============================================================================
CREATE TABLE repositories (
    repository_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    repo_type repo_type_enum NOT NULL,
    catalog_system TEXT, -- e.g., 'Koha', 'FS Catalog', 'Ancestry', 'Archion'
    base_url TEXT,
    location_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE localities (
    locality_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    parent_locality_id UUID REFERENCES localities(locality_id) ON DELETE SET NULL,
    fs_place_id INTEGER UNIQUE, -- FamilySearch Place Authority ID
    fs_catalog_place_path TEXT, -- e.g., 'Germany, Württemberg, Neckarsulm, Offenau'
    standardized_name TEXT NOT NULL,
    jurisdiction_level TEXT, -- e.g., 'country', 'state', 'district', 'town_parish'
    historical_variants JSONB DEFAULT '[]'::jsonb, -- Array of historical spellings/jurisdictions
    latitude NUMERIC(9, 6),
    longitude NUMERIC(9, 6),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_localities_parent ON localities(parent_locality_id);
CREATE INDEX idx_localities_fs_place_id ON localities(fs_place_id);

-- ============================================================================
-- 3. CATALOGS & TOP-LEVEL COLLECTIONS (Koha Biblio, FS Catalog, Ancestry DB)
-- ============================================================================
CREATE TABLE catalog_collections (
    collection_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    platform platform_source_enum NOT NULL,
    repository_id UUID REFERENCES repositories(repository_id) ON DELETE SET NULL,
    locality_id UUID REFERENCES localities(locality_id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    author_creator TEXT, -- e.g., 'Katholische Kirche Offenau'

    -- Platform-Specific Identifiers
    ancestry_dbid TEXT,        -- e.g., '61389' (Württemberg Family Tables)
    fs_collection_id TEXT,     -- FS Historical Records Collection ID
    fs_catalog_id TEXT,        -- FS Catalog Title Number
    koha_biblionumber INTEGER, -- Koha biblio.biblionumber
    oclc_number TEXT,

    date_start INTEGER,
    date_end INTEGER,
    collection_url TEXT,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_collections_ancestry_dbid ON catalog_collections(ancestry_dbid);
CREATE INDEX idx_collections_fs_collection_id ON catalog_collections(fs_collection_id);
CREATE INDEX idx_collections_fs_catalog_id ON catalog_collections(fs_catalog_id);
CREATE INDEX idx_collections_koha_biblio ON catalog_collections(koha_biblionumber);

-- ============================================================================
-- 4. PHYSICAL BOOKS ("BÄNDE" / ARCHIVAL VOLUMES)
-- ============================================================================
CREATE TABLE physical_books (
    book_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    holding_repository_id UUID REFERENCES repositories(repository_id) ON DELETE SET NULL,
    locality_id UUID REFERENCES localities(locality_id) ON DELETE SET NULL,
    koha_biblionumber INTEGER, -- Optional direct link if cataloged per-volume in Koha

    band_number TEXT,          -- e.g., 'Band 4', 'FR II'
    title_or_type TEXT NOT NULL, -- e.g., 'Familienregister', 'Tauf-, Ehe- und Totenbuch'
    archive_call_number TEXT,  -- Original archive shelf/signature code
    edge_tab_base_label TEXT,  -- Verified archive/band label visible on image edge tabs
    date_start INTEGER,
    date_end INTEGER,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_physical_books_locality ON physical_books(locality_id);

-- ============================================================================
-- 5. SOURCE UNITS (Microfilm Rolls, DGS Folders, Koha Items)
-- ============================================================================
CREATE TABLE source_units (
    unit_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    carrier_type carrier_type_enum NOT NULL,
    host_repository_id UUID REFERENCES repositories(repository_id) ON DELETE SET NULL,

    -- FamilySearch Microfilm & Digital Folder Spine
    fhl_film_number TEXT,      -- e.g., '1054321'
    fhl_item_number TEXT,      -- e.g., 'Item 2'
    dgs_number TEXT,           -- e.g., '008123456' (9-10 digits)
    fs_dgs_ark TEXT,           -- e.g., 'ark:/61903/3:2:...' (Folder-level ARK)

    -- Ancestry Roll / Batch Spine
    ancestry_roll_prefix TEXT, -- e.g., '32189_265384' (from iid before the hyphen)

    -- Koha Physical Item Copy
    koha_itemnumber INTEGER,   -- Koha items.itemnumber
    koha_barcode TEXT,         -- Koha items.barcode
    call_number TEXT,

    volume_note TEXT,          -- Film/digital note text (e.g., 'Familienregister 1808-1875')
    total_images INTEGER,
    access_level access_level_enum DEFAULT 'public',
    unit_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_source_units_fhl ON source_units(fhl_film_number, fhl_item_number);
CREATE INDEX idx_source_units_dgs ON source_units(dgs_number);
CREATE INDEX idx_source_units_ancestry_roll ON source_units(ancestry_roll_prefix);
CREATE INDEX idx_source_units_koha_item ON source_units(koha_itemnumber);

-- Many-to-Many Bridge: Maps Physical Books (Bände) <-> Digital/Film Carriers
CREATE TABLE book_unit_mappings (
    mapping_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    book_id UUID NOT NULL REFERENCES physical_books(book_id) ON DELETE CASCADE,
    unit_id UUID NOT NULL REFERENCES source_units(unit_id) ON DELETE CASCADE,
    start_image INTEGER,       -- First frame of this Band on this DGS/roll
    end_image INTEGER,         -- Last frame of this Band on this DGS/roll
    part_label TEXT,           -- e.g., 'Teil 1 (A-K)' if a Band is split across films
    UNIQUE (book_id, unit_id, start_image)
);

-- ============================================================================
-- 6. BROWSE WAYPOINTS (Ancestry & FamilySearch Nested Dropdown Trees)
-- ============================================================================
CREATE TABLE browse_waypoints (
    waypoint_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    collection_id UUID NOT NULL REFERENCES catalog_collections(collection_id) ON DELETE CASCADE,
    parent_waypoint_id UUID REFERENCES browse_waypoints(waypoint_id) ON DELETE CASCADE,
    locality_id UUID REFERENCES localities(locality_id) ON DELETE SET NULL,
    unit_id UUID REFERENCES source_units(unit_id) ON DELETE SET NULL, -- Populated at leaf level

    waypoint_level INTEGER NOT NULL, -- 1 = Location/Parish, 2 = Record Type & Dates
    label TEXT NOT NULL,             -- Exact text from dropdown (e.g., 'Offenau', 'Familienregister 1808-1875')
    sort_order INTEGER,
    waypoint_url TEXT,
    UNIQUE (collection_id, parent_waypoint_id, label)
);

CREATE INDEX idx_waypoints_collection ON browse_waypoints(collection_id);
CREATE INDEX idx_waypoints_unit ON browse_waypoints(unit_id);

-- ============================================================================
-- 7. CITATIONS (Image & Index-Level Evidence)
-- ============================================================================
CREATE TABLE citations (
    citation_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    book_id UUID REFERENCES physical_books(book_id) ON DELETE SET NULL,
    unit_id UUID REFERENCES source_units(unit_id) ON DELETE SET NULL,
    collection_id UUID REFERENCES catalog_collections(collection_id) ON DELETE SET NULL,

    -- Dual Platform Frame & Page Locators
    fs_image_number INTEGER,
    ancestry_image_number INTEGER,
    page_folio TEXT,           -- e.g., 'Fol. 42r', 'p. 118'
    entry_number TEXT,         -- e.g., 'Family #34', 'Act 12'

    -- Dissected FamilySearch ARKs
    fs_image_ark TEXT,         -- 'ark:/61903/3:1:...' (Digital Image)
    fs_person_ark TEXT,        -- 'ark:/61903/1:1:...' (Indexed Person)
    fs_group_ark TEXT,         -- 'ark:/61903/1:2:...' (Indexed Household/Group)

    -- Ancestry Direct Identifiers
    ancestry_iid TEXT,         -- e.g., '32189_265384-00045'
    ancestry_record_h TEXT,    -- 'h=' parameter from Ancestry index URL

    -- Edge Metadata Tab & Transcription
    edge_tab_metadata JSONB DEFAULT '{}'::jsonb, -- e.g., {"tab_year": "1842", "tab_code": "FR II", "section": "L-Z"}
    transcription TEXT,
    direct_url TEXT,
    local_file_path TEXT,
    accessed_on DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),

    -- Constraint ensuring valid FS ARK prefix structure if supplied
    CONSTRAINT chk_fs_image_ark CHECK (fs_image_ark IS NULL OR fs_image_ark ~ '^ark:/61903/3:1:[A-Za-z0-9-]+$'),
    CONSTRAINT chk_fs_person_ark CHECK (fs_person_ark IS NULL OR fs_person_ark ~ '^ark:/61903/1:1:[A-Za-z0-9-]+$')
);

CREATE INDEX idx_citations_book ON citations(book_id);
CREATE INDEX idx_citations_unit ON citations(unit_id);
CREATE INDEX idx_citations_fs_image_ark ON citations(fs_image_ark);



DROP TABLE IF EXISTS CITATIONS;
DROP TABLE IF EXISTS BROWSE_WAYPOINTS;
DROP TABLE IF EXISTS BOOK_UNIT_MAPPINGS;
DROP TABLE IF EXISTS SOURCE_UNITS;
DROP TABLE IF EXISTS PHYSICAL_BOOKS;
DROP TABLE IF EXISTS CATALOG_COLLECTIONS;
DROP TABLE IF EXISTS LOCALITIES;
DROP TABLE IF EXISTS REPOSITORIES;

-- ============================================================================
-- 1. REPOSITORIES
-- ============================================================================
CREATE TABLE REPOSITORIES (
    repository_id UUID PRIMARY KEY NOT NULL UNIQUE,
    name Text NOT NULL,
    repo_type ENUM ("online_platform", "physical_archive", "library", "church_parish", "civil_registry") NOT NULL,
    catalog_system Text,
    base_url Text,
    location_notes Text,
    created_at TIMESTAMPTZ NOT NULL
);
/**
@table: REPOSITORIES
@description: Physical archives, libraries, and digital platforms (Ancestry, FS, Koha)
@location: 100.0 100.0
@colors: title(#FF2C3E50) repository_id(#FF660000) name(#FF666666) repo_type(#FF666666) catalog_system(#FF666666) base_url(#FF666666) location_notes(#FF666666) created_at(#FF666666)
*/

-- ============================================================================
-- 2. LOCALITIES (Self-Referencing FS Place Authority Hierarchy)
-- ============================================================================
CREATE TABLE LOCALITIES (
    locality_id UUID PRIMARY KEY NOT NULL UNIQUE,
    parent_locality_id UUID,
    fs_place_id Integer UNIQUE,
    fs_catalog_place_path Text,
    standardized_name Text NOT NULL,
    jurisdiction_level ENUM ("country", "state", "district", "town_parish") NOT NULL,
    historical_variants JSONb,
    latitude Numeric,
    longitude Numeric,
    created_at TIMESTAMPTZ NOT NULL
);
/**
@table: LOCALITIES
@description: Hierarchical FamilySearch localities bridging FS Catalog and Ancestry waypoints
@location: 100.0 520.0
@colors: title(#FF2E7D32) locality_id(#FF660000) parent_locality_id(#FF1565C0) fs_place_id(#FF666666) fs_catalog_place_path(#FF666666) standardized_name(#FF666666) jurisdiction_level(#FF666666) historical_variants(#FF666666) latitude(#FF666666) longitude(#FF666666) created_at(#FF666666)
*/

-- ============================================================================
-- 3. CATALOG COLLECTIONS (Ancestry DBs, FS Collections/Catalog, Koha Biblio)
-- ============================================================================
CREATE TABLE CATALOG_COLLECTIONS (
    collection_id UUID PRIMARY KEY NOT NULL UNIQUE,
    platform ENUM ("familysearch", "ancestry", "koha", "other") NOT NULL,
    repository_id UUID,
    locality_id UUID,
    title Text NOT NULL,
    author_creator Text,
    ancestry_dbid Text,
    fs_collection_id Text,
    fs_catalog_id Text,
    koha_biblionumber Integer,
    oclc_number Text,
    date_start Integer,
    date_end Integer,
    collection_url Text,
    notes Text,
    created_at TIMESTAMPTZ NOT NULL
);
/**
@table: CATALOG_COLLECTIONS
@description: Top-level Ancestry databases, FS Catalog titles, FS Collections, and Koha biblio records
@location: 550.0 100.0
@colors: title(#FF1565C0) collection_id(#FF660000) platform(#FF666666) repository_id(#FF1565C0) locality_id(#FF1565C0) title(#FF666666) author_creator(#FF666666) ancestry_dbid(#FF666666) fs_collection_id(#FF666666) fs_catalog_id(#FF666666) koha_biblionumber(#FF666666) oclc_number(#FF666666) date_start(#FF666666) date_end(#FF666666) collection_url(#FF666666) notes(#FF666666) created_at(#FF666666)
*/

-- ============================================================================
-- 4. PHYSICAL BOOKS (Original Archival Volumes / "Bände")
-- ============================================================================
CREATE TABLE PHYSICAL_BOOKS (
    book_id UUID PRIMARY KEY NOT NULL UNIQUE,
    holding_repository_id UUID,
    locality_id UUID,
    koha_biblionumber Integer,
    band_number Text,
    title_or_type Text NOT NULL,
    archive_call_number Text,
    edge_tab_base_label Text,
    date_start Integer,
    date_end Integer,
    notes Text,
    created_at TIMESTAMPTZ NOT NULL
);
/**
@table: PHYSICAL_BOOKS
@description: Individual bound archival volumes (Bände) independent of microfilm/DGS splits
@location: 550.0 660.0
@colors: title(#FF6A1B9A) book_id(#FF660000) holding_repository_id(#FF1565C0) locality_id(#FF1565C0) koha_biblionumber(#FF666666) band_number(#FF666666) title_or_type(#FF666666) archive_call_number(#FF666666) edge_tab_base_label(#FF666666) date_start(#FF666666) date_end(#FF666666) notes(#FF666666) created_at(#FF666666)
*/

-- ============================================================================
-- 5. SOURCE UNITS (FHL Films, DGS Folders, Ancestry Rolls, Koha Items)
-- ============================================================================
CREATE TABLE SOURCE_UNITS (
    unit_id UUID PRIMARY KEY NOT NULL UNIQUE,
    carrier_type ENUM ("dgs_folder", "microfilm", "microfiche", "bound_volume", "digital_file_set", "cd_dvd") NOT NULL,
    host_repository_id UUID,
    fhl_film_number Text,
    fhl_item_number Text,
    dgs_number Text,
    fs_dgs_ark Text,
    ancestry_roll_prefix Text,
    koha_itemnumber Integer,
    koha_barcode Text,
    call_number Text,
    volume_note Text,
    total_images Integer,
    access_level ENUM ("public", "fs_account", "fhc_affiliate", "fsl_only", "paid_subscription", "onsite_only") NOT NULL,
    unit_url Text,
    created_at TIMESTAMPTZ NOT NULL
);
/**
@table: SOURCE_UNITS
@description: Physical or digital carriers bridging FHL film numbers, DGS folders, Ancestry rolls, and Koha items
@location: 1020.0 520.0
@colors: title(#FFEF6C00) unit_id(#FF660000) carrier_type(#FF666666) host_repository_id(#FF1565C0) fhl_film_number(#FF666666) fhl_item_number(#FF666666) dgs_number(#FF666666) fs_dgs_ark(#FF666666) ancestry_roll_prefix(#FF666666) koha_itemnumber(#FF666666) koha_barcode(#FF666666) call_number(#FF666666) volume_note(#FF666666) total_images(#FF666666) access_level(#FF666666) unit_url(#FF666666) created_at(#FF666666)
*/

-- ============================================================================
-- 6. BOOK UNIT MAPPINGS (Many-to-Many: Physical Bände <-> Film/DGS Carriers)
-- ============================================================================
CREATE TABLE BOOK_UNIT_MAPPINGS (
    mapping_id UUID PRIMARY KEY NOT NULL UNIQUE,
    book_id UUID NOT NULL,
    unit_id UUID NOT NULL,
    start_image Integer,
    end_image Integer,
    part_label Text
);
/**
@table: BOOK_UNIT_MAPPINGS
@description: Maps multi-film Bände or multi-Band films with start/end image bounds
@location: 1020.0 1050.0
@colors: title(#FF455A64) mapping_id(#FF660000) book_id(#FF1565C0) unit_id(#FF1565C0) start_image(#FF666666) end_image(#FF666666) part_label(#FF666666)
*/

-- ============================================================================
-- 7. BROWSE WAYPOINTS (Ancestry & FS Nested Dropdown Hierarchies)
-- ============================================================================
CREATE TABLE BROWSE_WAYPOINTS (
    waypoint_id UUID PRIMARY KEY NOT NULL UNIQUE,
    collection_id UUID NOT NULL,
    parent_waypoint_id UUID,
    locality_id UUID,
    unit_id UUID,
    waypoint_level Integer NOT NULL,
    label Text NOT NULL,
    sort_order Integer,
    waypoint_url Text
);
/**
@table: BROWSE_WAYPOINTS
@description: Nested browse dropdowns (Level 1: Location/Parish, Level 2: Record Type & Dates)
@location: 1020.0 100.0
@colors: title(#FF00838F) waypoint_id(#FF660000) collection_id(#FF1565C0) parent_waypoint_id(#FF1565C0) locality_id(#FF1565C0) unit_id(#FF1565C0) waypoint_level(#FF666666) label(#FF666666) sort_order(#FF666666) waypoint_url(#FF666666)
*/

-- ============================================================================
-- 8. CITATIONS (Page, Image, ARK, IID & Edge Tab Evidence)
-- ============================================================================
CREATE TABLE CITATIONS (
    citation_id UUID PRIMARY KEY NOT NULL UNIQUE,
    book_id UUID,
    unit_id UUID,
    collection_id UUID,
    fs_image_number Integer,
    ancestry_image_number Integer,
    page_folio Text,
    entry_number Text,
    fs_image_ark Text,
    fs_person_ark Text,
    fs_group_ark Text,
    ancestry_iid Text,
    ancestry_record_h Text,
    edge_tab_metadata JSONb,
    transcription Text,
    direct_url Text,
    local_file_path Text,
    accessed_on Date,
    created_at TIMESTAMPTZ NOT NULL
);
/**
@table: CITATIONS
@description: Granular page/image citations with dissected FS ARKs, Ancestry IIDs, and edge tab JSON
@location: 1500.0 420.0
@colors: title(#FFAD1457) citation_id(#FF660000) book_id(#FF1565C0) unit_id(#FF1565C0) collection_id(#FF1565C0) fs_image_number(#FF666666) ancestry_image_number(#FF666666) page_folio(#FF666666) entry_number(#FF666666) fs_image_ark(#FF666666) fs_person_ark(#FF666666) fs_group_ark(#FF666666) ancestry_iid(#FF666666) ancestry_record_h(#FF666666) edge_tab_metadata(#FF666666) transcription(#FF666666) direct_url(#FF666666) local_file_path(#FF666666) accessed_on(#FF666666) created_at(#FF666666)
*/

-- ============================================================================
-- FOREIGN KEY CONSTRAINTS
-- ============================================================================
ALTER TABLE LOCALITIES ADD CONSTRAINT LOCALITIES_parent_locality_id_LOCALITIES_locality_id FOREIGN KEY (parent_locality_id) REFERENCES LOCALITIES(locality_id) ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE CATALOG_COLLECTIONS ADD CONSTRAINT CATALOG_COLLECTIONS_repository_id_REPOSITORIES_repository_id FOREIGN KEY (repository_id) REFERENCES REPOSITORIES(repository_id) ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE CATALOG_COLLECTIONS ADD CONSTRAINT CATALOG_COLLECTIONS_locality_id_LOCALITIES_locality_id FOREIGN KEY (locality_id) REFERENCES LOCALITIES(locality_id) ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE PHYSICAL_BOOKS ADD CONSTRAINT PHYSICAL_BOOKS_holding_repository_id_REPOSITORIES_repository_id FOREIGN KEY (holding_repository_id) REFERENCES REPOSITORIES(repository_id) ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE PHYSICAL_BOOKS ADD CONSTRAINT PHYSICAL_BOOKS_locality_id_LOCALITIES_locality_id FOREIGN KEY (locality_id) REFERENCES LOCALITIES(locality_id) ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE SOURCE_UNITS ADD CONSTRAINT SOURCE_UNITS_host_repository_id_REPOSITORIES_repository_id FOREIGN KEY (host_repository_id) REFERENCES REPOSITORIES(repository_id) ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE BOOK_UNIT_MAPPINGS ADD CONSTRAINT BOOK_UNIT_MAPPINGS_book_id_PHYSICAL_BOOKS_book_id FOREIGN KEY (book_id) REFERENCES PHYSICAL_BOOKS(book_id) ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE BOOK_UNIT_MAPPINGS ADD CONSTRAINT BOOK_UNIT_MAPPINGS_unit_id_SOURCE_UNITS_unit_id FOREIGN KEY (unit_id) REFERENCES SOURCE_UNITS(unit_id) ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE BROWSE_WAYPOINTS ADD CONSTRAINT BROWSE_WAYPOINTS_collection_id_CATALOG_COLLECTIONS_collection_id FOREIGN KEY (collection_id) REFERENCES CATALOG_COLLECTIONS(collection_id) ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE BROWSE_WAYPOINTS ADD CONSTRAINT BROWSE_WAYPOINTS_parent_waypoint_id_BROWSE_WAYPOINTS_waypoint_id FOREIGN KEY (parent_waypoint_id) REFERENCES BROWSE_WAYPOINTS(waypoint_id) ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE BROWSE_WAYPOINTS ADD CONSTRAINT BROWSE_WAYPOINTS_locality_id_LOCALITIES_locality_id FOREIGN KEY (locality_id) REFERENCES LOCALITIES(locality_id) ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE BROWSE_WAYPOINTS ADD CONSTRAINT BROWSE_WAYPOINTS_unit_id_SOURCE_UNITS_unit_id FOREIGN KEY (unit_id) REFERENCES SOURCE_UNITS(unit_id) ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE CITATIONS ADD CONSTRAINT CITATIONS_book_id_PHYSICAL_BOOKS_book_id FOREIGN KEY (book_id) REFERENCES PHYSICAL_BOOKS(book_id) ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE CITATIONS ADD CONSTRAINT CITATIONS_unit_id_SOURCE_UNITS_unit_id FOREIGN KEY (unit_id) REFERENCES SOURCE_UNITS(unit_id) ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE CITATIONS ADD CONSTRAINT CITATIONS_collection_id_CATALOG_COLLECTIONS_collection_id FOREIGN KEY (collection_id) REFERENCES CATALOG_COLLECTIONS(collection_id) ON DELETE SET NULL ON UPDATE CASCADE;