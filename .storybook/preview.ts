import type { Preview } from '@storybook/vue3-vite';
import { setup } from '@storybook/vue3';
import { Quasar } from 'quasar';

// Import icon libraries
import '@quasar/extras/material-icons/material-icons.css';
import '@quasar/extras/roboto-font/roboto-font.css';

// Import Quasar css
import 'quasar/src/css/index.sass';

setup((app) => {
  app.use(Quasar, {
    plugins: {},
    config: {
      brand: {
        primary: '#1976d2',
        secondary: '#26a69a',
        accent: '#9c27b0',
        dark: '#1d1d1d',
        'dark-page': '#121212',
        positive: '#21ba45',
        negative: '#c10015',
        info: '#31ccec',
        warning: '#f2c037',
      }
    }
  });
});

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo',
    },
  },
};

export default preview;
