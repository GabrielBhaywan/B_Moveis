
import { BrowserRouter,Routes,Route,useLocation } from 'react-router-dom';
import { motion,AnimatePresence } from 'framer-motion';
import Intro from './components/Intro';
import { PageShell } from './components/Site';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Product from './pages/Product';
import { About,Offers,Contact } from './pages/InfoPages';
import './styles.css';
function RouteView(){const location=useLocation();return <AnimatePresence mode="wait"><motion.div key={location.pathname+location.search} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-5}} transition={{duration:.25}}><Routes location={location}><Route path="/" element={<Home/>}/><Route path="/produtos" element={<Catalog/>}/><Route path="/produto/:id" element={<Product/>}/><Route path="/ofertas" element={<Offers/>}/><Route path="/sobre" element={<About/>}/><Route path="/contato" element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes></motion.div></AnimatePresence>}
export default function App(){return <BrowserRouter><Intro/><PageShell><RouteView/></PageShell></BrowserRouter>}
