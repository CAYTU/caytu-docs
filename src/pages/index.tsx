import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import type { ReactNode } from "react";

function Hero(): ReactNode {
  const art = useBaseUrl("/img/product/caytu-v2-home.webp");
  return (
    <header className="hero">
      <div className="hero__bg" style={{ backgroundImage: `url(${art})` }} />
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="eyebrow">Caytu device docs</span>
          <h1>
            Put your device
            <span>on the Caytu stack.</span>
          </h1>
          <p>
            A Raspberry Pi in a building, or a robot in the field. One command
            enrols it, one dashboard runs it.
          </p>
          <div className="btn-row">
            <Link className="btn btn-primary" to="/docs/quickstart">
              Start in 15 minutes <span aria-hidden>&rarr;</span>
            </Link>
            <Link className="btn btn-ghost" to="/docs/">
              Browse the docs
            </Link>
          </div>
          <div className="need">
            <span className="chip">64-bit Linux</span>
            <span className="chip">Root access</span>
            <span className="chip">An internet connection</span>
          </div>
        </div>
      </div>
    </header>
  );
}

const STEPS = [
  {
    to: "/docs/create-device",
    title: "Create the device",
    body: "Add it on the Caytu platform and copy the enrolment link it gives you.",
  },
  {
    to: "/docs/enroll",
    title: "Run one command",
    body: "The link installs everything, enrols the device and starts its services.",
  },
  {
    to: "/docs/license",
    title: "Activate the license",
    body: "Paste your organization key and the license. Services start running.",
  },
  {
    to: "/docs/dashboard",
    title: "Open the dashboard",
    body: "Set a password, then configure the device from your browser.",
  },
];

function Steps(): ReactNode {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Four steps</span>
        <h2>From a box to a working device</h2>
        <p className="sub">
          Nothing to compile, no cloud keys to handle. Each step has a page, and
          they happen in this order.
        </p>
        <div className="steps">
          {STEPS.map((s, i) => (
            <Link className="cy-card" to={s.to} key={s.to}>
              <span className="cy-step">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Lanes(): ReactNode {
  return (
    <section className="section section--alt">
      <div className="container">
        <div className="lane">
          <div>
            <span className="eyebrow">One command</span>
            <h3>Enrolment does the whole install</h3>
            <p>
              The link from the platform carries your device id and a one-time
              token. Run it as root and it installs the CLI, sets up the
              services, enrols the device and brings the stack up.
            </p>
            <div className="terminal">
              <span className="c"># on the device</span>
              <br />
              <span className="p">$</span> curl -fsSL &quot;https://caytu.link/api/robots/enroll/est_...&quot; | sudo bash
            </div>
          </div>
          <div>
            <img
              className="cutout"
              src={useBaseUrl("/img/product/sito-e.webp")}
              alt="A Caytu Sito-E service robot"
            />
          </div>
        </div>

        <div className="lane lane--flip">
          <div>
            <div className="shot">
              <img src={useBaseUrl("/img/screens/home-simple.png")} alt="The Caytu device dashboard" />
            </div>
          </div>
          <div>
            <span className="eyebrow">One dashboard</span>
            <h3>Everything else is a browser tab</h3>
            <p>
              Brokers, sensors, cameras, alerts, people and updates. Settings
              go to the config file. Passwords, tokens and keys do not, and
              nothing shows one back to you.
            </p>
            <ul>
              <li>A simple view for operators, a full one for admins</li>
              <li>Per-person access to devices, cameras and doors</li>
              <li>Works on the local network, with or without internet</li>
            </ul>
            <Link className="btn btn-ghost" to="/docs/dashboard">
              See the dashboard <span aria-hidden>&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const PATHS = [
  {
    to: "/docs/connect",
    title: "Connect it",
    body: "Point the device at your MQTT broker, local and remote.",
  },
  {
    to: "/docs/sensors",
    title: "Add sensors",
    body: "Pair Zigbee devices and choose what they report.",
  },
  {
    to: "/docs/cameras",
    title: "Add cameras",
    body: "Discover IP and USB cameras and watch them live.",
  },
  {
    to: "/docs/live-view",
    title: "Watch and publish",
    body: "Live video in the browser, and out to a streaming service.",
  },
  {
    to: "/docs/integrations",
    title: "Bridges",
    body: "Alarms, access control, batteries and meters.",
  },
  {
    to: "/docs/middleware",
    title: "What leaves",
    body: "Decide which readings are forwarded to the platform.",
  },
  {
    to: "/docs/assistant",
    title: "The assistant",
    body: "Ask the device what is wrong, and let it fix it with your approval.",
  },
  {
    to: "/docs/alerts",
    title: "Automate and alert",
    body: "Rules, schedules, email and Telegram.",
  },
  {
    to: "/docs/people",
    title: "People and access",
    body: "Accounts, and who may see which camera or door.",
  },
  {
    to: "/docs/updates",
    title: "Keep it current",
    body: "Update the services, the bridges and the CLI itself.",
  },
  {
    to: "/docs/robots",
    title: "Set up a robot",
    body: "What differs on the robotics product line.",
  },
  {
    to: "/docs/reference/troubleshooting",
    title: "When it breaks",
    body: "The failures that actually happen, and what to check first.",
  },
];

function Paths(): ReactNode {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Then</span>
        <h2>Make it yours</h2>
        <p className="sub">Short pages. Take the ones your site needs.</p>
        <div className="cy-grid cy-grid-3">
          {PATHS.map((p) => (
            <Link className="cy-card" to={p.to} key={p.to}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout title="Device docs" description={siteConfig.tagline}>
      <Hero />
      <main>
        <Steps />
        <Lanes />
        <Paths />
      </main>
    </Layout>
  );
}
