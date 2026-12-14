import React from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import App from './App.jsx';
import {I18nProvider} from './i18n.jsx';
import {StoreProvider} from './store.jsx';
import './index.css';
createRoot(document.getElementById('root')).render(<BrowserRouter><I18nProvider><StoreProvider><App/></StoreProvider></I18nProvider></BrowserRouter>);
