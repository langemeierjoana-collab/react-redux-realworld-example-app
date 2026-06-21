import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import React from 'react';
import { store, history } from './store';

import { Route, Switch, Router } from 'react-router-dom';

import App from './components/App';

const root = createRoot(document.getElementById('root'));

root.render(
  <Provider store={store}>
    <Router history={history}>
      <Switch>
        <Route path="/" component={App} />
      </Switch>
    </Router>
  </Provider>
);
