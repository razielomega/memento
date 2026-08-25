const gulp = require('gulp');
const concat = require('gulp-concat');
const { exec } = require('child_process');

const files_to_concat = ['./js/variables.js', './js/debug.js', './js/utils.js', './js/memento.js', './js/color.js']; 
const output_folder = './dist';
const output_file = 'share.js';

// concat files
function buildJS() 
{
  return gulp.src(files_to_concat)
    .pipe(concat(output_file))
    .pipe(gulp.dest(output_folder));
}

// push to git
function gitPush(cb) {
  // Commands to stage the bundle, commit it, and push it upstream
  const command = `git add ${output_folder}/${output_file} && git commit -m "Automated build: updated ${output_file}" && git push origin main`;
  //const command = `git add .public/memento/shared.js && (git commit -m "Automated build: updated shared.js" || true) && git push origin main`;

  exec(command, (err, stdout, stderr) => 
  {
    if (err)
    {
      console.error(`Git Error: ${err.message}`);
      return cb(err);
    }
    if (stderr) console.log(`Git status: ${stderr}`);
    console.log(`Git output: ${stdout}`);
    cb();
  });
}

// set up file watch
function watchFiles() 
{
  // when files change, run buildJS first, then run gitpush automatically
  gulp.watch(files_to_concat, gulp.series(buildJS, gitPush));
}

// export the default runner
exports.default = gulp.series(buildJS, gitPush, watchFiles);