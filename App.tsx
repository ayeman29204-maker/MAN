import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MainLayout } from './src/layouts/MainLayout';

// 1. Public files
const publicFiles = import.meta.glob('/src/pages/public/**/*.tsx', { eager: true });

// 2. Private files 
const privateFiles = import.meta.glob('/src/pages/private/**/*.tsx', { eager: true });

const generateRoutes = (files: Record<string, any>, type: string) => {
  const routes = [];
  const baseDir = `/src/pages/${type.toLowerCase()}/`;

  for (const filePath in files) {
    //rm basedir & extension return relative path
    const relativePath = filePath.replace(baseDir, '').replace(/\.tsx$/, '');
    if (!relativePath) continue;

    //lowercase-fy
    const pathName = relativePath.toLowerCase();
    const Component = files[filePath].default;

    if (!Component) {
      console.error(`🚨 ERROR: ${filePath} is missing 'export default'! Route was NOT created.`);
      continue;
    }

    routes.push(<Route key={pathName} path={pathName} element={<Component />} />);
  }
  return routes;
};

function App() {
  return (
      <Router>
        
          <Routes>
            <Route element={<MainLayout/>}>
            {/* Standard Dashboard Layout */}
            {generateRoutes(privateFiles, "Private")}
            {generateRoutes(publicFiles, "Public")}
            </Route>
          </Routes>
      </Router>
  );
}

export default App;