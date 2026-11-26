import './App.css'
import { FaUserTie, FaFileInvoiceDollar, FaThLarge, FaHeadset, FaHome } from 'react-icons/fa'
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { FaCameraRetro, FaPaintBrush, FaAddressCard, FaRegSnowflake, FaCar } from 'react-icons/fa';
import { MdAccessTimeFilled, MdOutlineMiscellaneousServices } from "react-icons/md";
import { AiFillPicture } from "react-icons/ai";
import { FaCamera } from "react-icons/fa";
import RPLogo from './assets/RP_logo.png';
import DriveLogo from './assets/TheDRIVE.png';
import GroupLogo from './assets/LFX_DB_Logo.png';
import { GiHighGrass, GiSeedling } from "react-icons/gi";
import { MdFormatListBulleted } from "react-icons/md";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { CgMonday } from "react-icons/cg";




/* Reusable external link component */
function ExternalLink({ url, children }) {
  return (
    <a
      href={url}
      onClick={(e) => {
        e.preventDefault();
        window.open(url, "_blank", "noopener,noreferrer");
      }}
      className="link-card"
    >
      {children}
    </a>
  );
}

function Home() {
  return (
    <div className="container">
      <h1>LFX HQ Resources</h1>

      {/* ---------- ROW 1 ---------- */}
      <div className="links">
        <ExternalLink url="https://time.landscapefx.com/">
          <MdAccessTimeFilled /><span>Punch In/Out</span>
        </ExternalLink>

        <ExternalLink url="https://platform.risepeople.com/app/#/auth/">
          <FaUserTie /><span>Rise</span>
        </ExternalLink>

        <ExternalLink url="https://home.thelfxgroup.com/login?next=/">
          <FaHome /><span>LFX Home</span>
        </ExternalLink>

        <ExternalLink url="https://app.approvalmax.com/requests/myDecisionRequired">
          <IoIosCheckmarkCircle /><span>ApprovalMax</span>
        </ExternalLink>

        <ExternalLink url="https://landscapefx-my.sharepoint.com/:x:/p/cbolton/EWlnAYRr4IFOuh_I1Lgmrc8B-a2ikYAThTZwy8cdvDRzdA?e=bS4VN0">
          <FaFileInvoiceDollar /><span>Expense Report</span>
        </ExternalLink>
      </div>

      {/* ---------- ROW 2 ---------- */}
      <div className="links">
        <ExternalLink url="https://forms.office.com/pages/responsepage.aspx?id=nFV4rvechk2pmiSX97OmhYQKJxD9jK5PhW9EGz09kONUNk1TN0pCVlZPNENNRTAzSUw5SzVQQk9ERS4u&route=shorturl">
          <MdFormatListBulleted /><span>Purchase Approval Form</span>
        </ExternalLink>

        <a href="mailto:help@landscapefx.com" className="link-card">
          <FaHeadset /><span>IT Help Desk</span>
        </a>

        <ExternalLink url="https://forms.office.com/pages/responsepage.aspx?id=nFV4rvechk2pmiSX97OmhV21RcM1tnxJgEkvZOrjMGpURU41V0NOSVVDVVFSUVY0NTgxNDVNMzNQMi4u&route=shorturl">
          <FaPaintBrush /><span>Creative Request</span>
        </ExternalLink>

        <ExternalLink url="https://forms.office.com/pages/responsepage.aspx?id=nFV4rvechk2pmiSX97OmhV21RcM1tnxJgEkvZOrjMGpURFU2Wk1KNkVCVEFDMzhQVDdTRk81TzFCQS4u&route=shorturl">
          <FaCameraRetro /><span>Photography Request</span>
        </ExternalLink>

        <ExternalLink url="https://forms.office.com/pages/responsepage.aspx?id=nFV4rvechk2pmiSX97OmhV21RcM1tnxJgEkvZOrjMGpUNkY1TEpCR0I5RUcxVzI0QVVUMzMyREtXWC4u&route=shorturl">
          <FaAddressCard /><span>Business Card Request</span>
        </ExternalLink>
      </div>

      {/* ---------- ROW 3 ---------- */}
      <div className="links">
        <ExternalLink url="https://landscapefx.sharepoint.com/sites/TheDriveStudio/Shared%20Documents/Forms/AllItems.aspx?id=%2Fsites%2FTheDriveStudio%2FShared%20Documents%2FGeneral%2FLOGOS&viewid=5de9d73d%2Dc0bb%2D4076%2D9022%2Dbfa637d88c5a&ga=1">
          <AiFillPicture /><span>Logos</span>
        </ExternalLink>

        <ExternalLink url="https://landscapefx.sharepoint.com/sites/TheDriveStudio/Shared%20Documents/Forms/AllItems.aspx?id=%2Fsites%2FTheDriveStudio%2FShared%20Documents%2FGeneral%2FThe%20LFX%20Group%2FLFX%20Group%20Marketing%20Assets&viewid=5de9d73d%2Dc0bb%2D4076%2D9022%2Dbfa637d88c5a&p=true&ga=1">
          <AiFillPicture /><span>Marketing Assets</span>
        </ExternalLink>

        <ExternalLink url="https://www.lfxsupplycentre.com/web/login#cids=6&action=menu">
          <FaThLarge /><span>Odoo</span>
        </ExternalLink>

        <ExternalLink url="https://app.companycam.com/users/sign_in">
          <FaCamera /><span>CompanyCam</span>
        </ExternalLink>

        <ExternalLink url="https://app.yetisoftware.com/dispatch">
          <FaRegSnowflake /><span>Yeti</span>
        </ExternalLink>
      </div>

      {/* ---------- ROW 4 ---------- */}
      <div className="links">
        <ExternalLink url="https://landscape-effects-group.monday.com/">
          <CgMonday /><span>Monday</span>
        </ExternalLink>

        <ExternalLink url="https://cloud.samsara.com/o/5002598/fleet/list?selectedSortKey=alphaAsc">
          <FaCar /><span>Samsara</span>
        </ExternalLink>

        <ExternalLink url="https://form.jotform.com/63543736394262">
          <MdOutlineMiscellaneousServices /><span>Equip Service / Damage</span>
        </ExternalLink>

        <ExternalLink url="https://form.jotform.com/253074861364056">
          <GiHighGrass /><span>Pesticides Application</span>
        </ExternalLink>

        <ExternalLink url="https://form.jotform.com/262714750196057">
          <GiSeedling /><span>Seeding Material Pull</span>
        </ExternalLink>
      </div>

      <h1 className="companies-title">LFX Group Of Companies</h1>
      <div className="links companies">
        <ExternalLink url="https://www.landscapefx.com/">
          <div className="logo-box">
            <img src={GroupLogo} alt="Group Logo" className="card-img" />
          </div>
        </ExternalLink>
      
        <ExternalLink url="https://rochesterplace.com/">
          <div className="logo-box">
            <img src={RPLogo} alt="Rochester Place" className="card-img rp-logo" />
          </div>
        </ExternalLink>
      
        <ExternalLink url="https://thedrivemagazine.com/">
          <div className="logo-box">
            <img src={DriveLogo} alt="The Drive" className="card-img" />
          </div>
        </ExternalLink>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;
