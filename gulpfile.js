const gulp = require('gulp');
const concat = require('gulp-concat');
const { exec } = require('child_process');

const files_to_concat = ['./js/ref.js', './js/variables.js', './js/debug.js', './js/utils.js', './js/color.js', './js/memento.js', './js/run.js']; 
//const folders_to_push = ['./js', './dist', './libraries', './other', './backups', ]
const output_folder = './dist';
const output_file = 'share.js';

// concat files
function buildJS() {
  return gulp.src(files_to_concat)
    .pipe(concat(output_file))
    .pipe(gulp.dest(output_folder));
}

// push concated file to git
function gitPush(cb) {
  // Commands to stage the bundle, commit it, and push it upstream
  const command = `git add . && git commit --allow-empty -m "Automated build: updated ${output_file}" && git push origin main`;

  exec(command, (err, stdout, stderr) => {
    if (err) {
      console.error(`Git Error: ${err.message}`);
      return cb(err);
    }
    if (stderr) console.log(`Git status: ${stderr}`);
    console.log(`Git output: ${stdout}`);
    cb();
  });
}

// set up file watch
function watchFiles() {
  // when files change, run buildJS first, then run gitpush automatically
  gulp.watch(['*/libraries/*', '*/js/*', '*/resources/*'], { usePolling: true, interval: 1000 }, gulp.series(buildJS, gitPush));
}

// export the default runner
exports.default = gulp.series(buildJS, gitPush, watchFiles);