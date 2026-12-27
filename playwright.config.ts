import base from '@brainage04/web-ui-checks/static-site';

// The shared config matches *.ui.ts; ModCheckSite's dashboard counts *.spec.ts files instead.
export default { ...base, testMatch: '*.spec.ts' };
