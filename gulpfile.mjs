/*
 * Wanderlust build pipeline (Gulp)
 * ---------------------------------
 * src/  = the files we edit
 * dist/ = the finished, optimised site that gets deployed to Render
 *
 * DECISION: this file is "gulpfile.mjs" (ES module) instead of "gulpfile.js".
 * gulp-imagemin v9 is published only as an ES module, so it must be loaded
 * with `import`, not `require`. The .mjs extension tells Node to treat this
 * single file as an ES module without changing the rest of the project.
 *
 * DECISION: every task is a named function declaration (no arrow functions).
 * Named functions show up by name in Gulp's console output, which makes
 * the build log easy to read and debug.
 */

import gulp from 'gulp';
import imagemin from 'gulp-imagemin';
import { rm } from 'node:fs/promises';

const { src, dest, series, parallel, watch } = gulp;

// One place for every path, so a folder rename only needs one edit here.
const paths = {
  html: 'src/**/*.html',
  css: 'src/css/**/*.css',
  js: 'src/js/**/*.js',
  images: 'src/images/**/*.{jpg,jpeg,png,gif,svg,webp}',
  dist: 'dist'
};

// Only the two Bootstrap files the site actually uses are copied, not the
// whole package (which also contains source maps, RTL builds, etc.).
const bootstrapFiles = [
  'node_modules/bootstrap/dist/css/bootstrap.min.css',
  'node_modules/bootstrap/dist/js/bootstrap.bundle.min.js'
];

/*
 * Delete the old dist/ folder so removed or renamed files never linger.
 * DECISION: uses Node's built-in fs module instead of an extra npm package
 * (like "del"), because fs is part of Node core and already in the course.
 */
async function cleanDist() {
  await rm(paths.dist, { recursive: true, force: true });
}

// HTML is copied as-is, keeping the folder structure (index.html, pages/...).
function copyHtml() {
  return src(paths.html).pipe(dest(paths.dist));
}

function copyCss() {
  return src(paths.css).pipe(dest(paths.dist + '/css'));
}

function copyJs() {
  return src(paths.js).pipe(dest(paths.dist + '/js'));
}

/*
 * Compress every image before it is deployed.
 * DECISION: `encoding: false` is required in Gulp 5. By default Gulp 5 reads
 * files as text (UTF-8), which silently corrupts binary files like JPGs.
 * Turning encoding off makes Gulp pass the raw bytes to imagemin.
 */
function optimiseImages() {
  return src(paths.images, { encoding: false })
    .pipe(imagemin({ verbose: true }))
    .pipe(dest(paths.dist + '/images'));
}

// Bootstrap is installed with npm, then copied into dist/vendor so the live
// site never depends on a third-party CDN being online.
function copyVendor() {
  return src(bootstrapFiles).pipe(dest(paths.dist + '/vendor/bootstrap'));
}

/*
 * Rebuild only the part that changed while we are working.
 * DECISION: images are watched too, but they are the slowest task, so they
 * only re-run when an image changes, not when HTML/CSS changes.
 */
function watchFiles() {
  watch(paths.html, copyHtml);
  watch(paths.css, copyCss);
  watch(paths.js, copyJs);
  watch(paths.images, optimiseImages);
}

/*
 * series()   = run one after another (clean MUST finish before copying)
 * parallel() = run at the same time (these tasks don't depend on each other)
 */
const build = series(cleanDist, parallel(copyHtml, copyCss, copyJs, optimiseImages, copyVendor));

export { build, cleanDist as clean };
export default series(build, watchFiles);
