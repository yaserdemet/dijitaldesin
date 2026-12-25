// Route path constants

function path(root, sublink) {
  return `${root}${sublink}`;
}

const ROOTS_APP = '/';

// ----------------------------------------------------------------------

export const PATH_PAGE = {
  root: ROOTS_APP,
  home: path(ROOTS_APP, ''),
  about: path(ROOTS_APP, 'about'),
  services: path(ROOTS_APP, 'services'),
  contact: path(ROOTS_APP, 'contact'),
  referances: path(ROOTS_APP, 'reference'),
  sss: path(ROOTS_APP, 'sss'),
  blog: path(ROOTS_APP, 'blog'),
  blogDetail: path(ROOTS_APP, 'blog/:slug'),
  kvkk: path(ROOTS_APP, 'kvkk'),
  secretPolicy: path(ROOTS_APP, 'secret-policy'),
  thankYou: path(ROOTS_APP, 'tesekkurler'),
  laluviaReport: path(ROOTS_APP, 'laluvia-rapor'),
  mervellionReport: path(ROOTS_APP, 'mervellion-rapor'),
  mervellionReport1824: path(ROOTS_APP, 'mervellion-rapor-18-24-aralik'),
  tugbacanReport: path(ROOTS_APP, 'tugbacan-rapor'),
  sinemkivancReport: path(ROOTS_APP, 'sinemkivanc-rapor'),
};