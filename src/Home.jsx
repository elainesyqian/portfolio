import { BackgroundGradientAnimation } from './BackgroundGradientAnimation'
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/react"

function Home() {
  return (
    <div className="page">
      <BackgroundGradientAnimation />
      <Analytics />
      <SpeedInsights/>
      <div className="container">
      <div className="name-row">
        <h1>Elaine Qian</h1>
        <p className='cname' data-tooltip="qián sī yuǎn">錢思遠</p>
      </div>
      <hr />
      <ul className="bio-list">
        <li><a href="https://cs.uwaterloo.ca/">cs @ uwaterloo</a></li>
        <li><a href="https://about.rogers.com/our-impact/scholarships-grants/">ted rogers legacy scholar</a></li>
        {/* <li>building the code that builds a better world 🌎</li> */}
        <li>i love puzzles, film, cooking (eating), and frolicking in my spare time</li>
      </ul>
      <h2>incoming</h2>
      <ul className="exp-list">
        <li>
          <div className="exp-row">
            <span className="exp-title">software engineering intern @ <a href="https://www.ecobee.com/about/">ecobee</a></span>
            <span className="date">winter 2027</span>
          </div>
          <ul className="sub-list">
            <li>backend + servers!</li>
          </ul>
        </li>
      </ul>
      <h2>previously</h2>
      <ul className="exp-list">
        <li>
          <div className="exp-row">
            <span className="exp-title">fullstack developer intern @ <a href="https://www.rbcroyalbank.com/">rbc</a></span>
            <span className="date">summer 2026</span>
          </div>
          <ul className="sub-list">
            <li>internal tools; bulk update + dynamic version control for 14k+ servers</li>
          </ul>
        </li>
        <li>
          <div className="exp-row">
            <span className="exp-title">software dev intern @ <a href="https://www.rbcroyalbank.com/">rbc</a></span>
            <span className="date">summer 2025 + 2024</span>
          </div>
          <ul className="sub-list">
            <li>devops + automation for caribbean banking tech → 90x performance gain</li>
            <li>built a fullstack financial plan validation service</li>
          </ul>
        </li>
        <li>
          <div className="exp-row">
            <span className="exp-title">ski + snowboard instructor @ <a href="https://ski-lakeridge.com/">lakeridge</a></span>
            <span className="date">winter 2025 + 2024</span>
          </div>
          <ul className="sub-list">
            <li>in the wild 🏂</li>
          </ul>
        </li>
      </ul>
      <h2>projects</h2>
      <ul className="proj-list">
        <li><a href="https://savebasketweaving.ca">savebasketweaving.ca</a> — emails MPPs to protest OSAP cuts</li>
      </ul>
    </div>
    <div className='footer-section'>
      <hr />
      <div className='footer-content'>
        <p className='footer'>🧩 last updated: november 2026</p>
        <div className='footer-links'>
          <a href="https://linkedin.com/in/elaineqian/">[linkedin]</a>
          <a href="https://github.com/elainesyqian/">[github]</a>
          <a href="mailto:elaineqian6@gmail.com">[email]</a>
        </div>
      </div>
    </div>
  </div>
  )
}

export default Home
