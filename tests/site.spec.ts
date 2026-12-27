import { checkStaticSite } from '@brainage04/web-ui-checks/static-site';

checkStaticSite({
  interactions: {
    // The new status takes the place of the text that was there.
    '/': [
      { selector: '#status-button', action: 'click', expectedChanges: ['.status-message > p', '.status-message code'] },
    ],
  },
});
