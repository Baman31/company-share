import { Route, Switch } from 'wouter';
import Layout from './components/Layout/Layout';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import CompanyDetailPage from './pages/CompanyDetailPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/search" component={SearchPage} />
        <Route path="/company/:id" component={CompanyDetailPage} />
        <Route component={NotFoundPage} />
      </Switch>
    </Layout>
  );
}
