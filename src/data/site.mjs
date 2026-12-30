// Everything that you may want to change later is in this file.
// Put text between quotes. null means "not known yet": the site then shows a yellow "To be added" mark.

export const site = {
  studentPrice: 'GHS 350',
  studentPeriod: '6 months',
  researcherPrice: 'GHS 650',
  researcherPeriod: '1 year',
  payment: 'mobile money',
  phone: '+233 54 537 1045',
  address: 'Suncity Taxi Rank, West Adenta, Accra, Ghana',
  downloadUrl: 'https://github.com/eddyblaze7/eirs-download/releases/download/v1.2.0/EIRS-1.2.0-setup.exe', // change this, the version and the size with every new version
  version: '1.2.0',
  installerSize: '47 MB',
  email: 'eddsinnovations@gmail.com',
  company: 'Edd Innovation Solutions',
};

const labels = { payment: 'way to pay', phone: 'phone number', address: 'business address', downloadUrl: 'download link' };
export const missing = Object.keys(labels).filter((k) => !site[k]).map((k) => labels[k]);
