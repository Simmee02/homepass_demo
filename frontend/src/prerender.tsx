import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import Intro from './pages/Intro';
import { structuredData } from './serviceContent';

export function render() {
  return {
    html: renderToString(<StaticRouter location="/"><Intro /></StaticRouter>),
    jsonld: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
  };
}
