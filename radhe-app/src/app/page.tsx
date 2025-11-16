import styles from "./page.module.css";

const modules = [
  {
    title: "Module 01 · नेटवर्क की दुनिया",
    description:
      "Understand how devices बात करते हैं — from IP basics to how data actually travels.",
    focus: ["IP & MAC address demo", "LAN vs WAN comparisons", "Packet travel story"],
  },
  {
    title: "Module 02 · Layer by Layer",
    description:
      "OSI & TCP/IP को decode करो with daily-life analogies that stick in your mind.",
    focus: ["7-layer breakdown", "Encapsulation flow", "Protocol flashcards"],
  },
  {
    title: "Module 03 · Tools of the Trade",
    description:
      "Wireshark से लेकर tracert तक, हर hacker का go-to toolkit यहाँ practice करो.",
    focus: ["Packet sniffing warmup", "Ping & traceroute drills", "Command cheat sheet"],
  },
  {
    title: "Module 04 · Security POV",
    description:
      "Ports, firewalls, VPN and beyond — कैसे attackers इनका misuse करते हैं और हम कैसे बचते हैं.",
    focus: ["Common attack surfaces", "Zero-trust mindset", "Practice hardening tips"],
  },
];

const stats = [
  { label: "OSI Layers", value: "7", subtext: "हर layer = अलग security angle" },
  { label: "Daily Lab Time", value: "30 min", subtext: "Consistency > marathon study" },
  { label: "Essential Tools", value: "05", subtext: "ping · tracert · arp · nmap · Wireshark" },
];

const osiLayers = [
  {
    name: "Physical",
    hint: "तारों की भाषा",
    protocol: "Bits & cabling",
    takeaway: "Signal, voltage, connectors — यहीं से data की heartbeat शुरू होती है.",
  },
  {
    name: "Data Link",
    hint: "Local IDs",
    protocol: "MAC, Switch",
    takeaway: "Frames बनते हैं, error detection होता है, और LAN में भरोसे की नींव रखी जाती है.",
  },
  {
    name: "Network",
    hint: "Best route finder",
    protocol: "IP, Router",
    takeaway: "Logical addressing + routing tables decide करते हैं data कहाँ जाएगा.",
  },
  {
    name: "Transport",
    hint: "Delivery guarantee",
    protocol: "TCP vs UDP",
    takeaway: "Ports खोलता है, segments बनाता है, और reliability का फैसला यहीं होता है.",
  },
  {
    name: "Session",
    hint: "Chai pe charcha",
    protocol: "TLS, NetBIOS",
    takeaway: "Connections को बनाए रखना, resume करना और sync रखना — think of meetings with agenda.",
  },
  {
    name: "Presentation",
    hint: "Translator layer",
    protocol: "SSL, MIME",
    takeaway: "Encryption, compression, encoding — data को समझदार रूप में भेजो.",
  },
  {
    name: "Application",
    hint: "User zone",
    protocol: "HTTP, DNS",
    takeaway: "जहाँ user और hacker दोनों खेलते हैं — सेवाएँ, APIs, apps सब यहीं.",
  },
];

const labSteps = [
  "Ping your router (gateway IP) and note latency changes हर 10 सेकंड में.",
  "Use `arp -a` to capture connected devices snapshot; suspicious MAC? flag it.",
  "Wireshark में HTTP filter लगाकर request-response pair observe करो.",
  "Traceroute (`tracert` / `traceroute`) से path map बनाओ और hops count करो.",
  "Netstat से open listening ports verify करो; unknown ports को research करो.",
];

const quickWins = [
  "Binary ↔ Decimal ↔ IP conversion का 5-minute drill daily practice करो.",
  "CIDR notations जैसे /24, /26 को visualize करो — कितने hosts fit होते हैं?",
  "Most common ports: 21, 22, 23, 25, 53, 80, 443, 3389 — इनका default service याद रखो.",
  "Home lab setup with two VMs + internal network = safe playground.",
];

const glossary = [
  {
    term: "Packet",
    meaning:
      "Data की छोटी dabba जिसमें header + payload होता है; यही hackers analyse करते हैं.",
  },
  {
    term: "Subnet",
    meaning:
      "Network को काटकर छोटे हिस्सों में बाँटना — control और security दोनों के लिए बेहतर.",
  },
  {
    term: "Latency",
    meaning:
      "Request भेजने और response आने का समय; high latency = investigation time.",
  },
  {
    term: "Throughput",
    meaning: "Practical data transfer rate; bandwidth से अलग, real performance metric.",
  },
  {
    term: "Handshake",
    meaning:
      "जैसे दोस्ती शुरू करने से पहले handshake, वैसे ही protocols connection confirm करते हैं.",
  },
  {
    term: "Encapsulation",
    meaning:
      "Layer दर layer data में wrappers add करना; इसी वजह से हम packets को peel कर पाते हैं.",
  },
];

export default function Home() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroBadge}>Namaste dosto! 🙏</div>
        <h1 className={styles.heroTitle}>
          Radhe Cyber Academy · Networking Basics
        </h1>
        <p className={styles.heroSubtitle}>
          “Network समझोगे तभी hacking समझोगे.” यहाँ से ethical hacking की strong
          foundation शुरू होती है — jargon free Hinglish में, straight to the point.
        </p>
        <div className={styles.heroActions}>
          <a className={styles.primaryCta} href="#modules">
            Start Learning Map
          </a>
          <a className={styles.secondaryCta} href="#osi">
            Decode OSI Model
          </a>
        </div>
        <div className={styles.statRow}>
          {stats.map((stat) => (
            <div key={stat.label} className={styles.statCard}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
              <span className={styles.statNote}>{stat.subtext}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="modules" className={styles.section}>
        <header className={styles.sectionHeader}>
          <span className={styles.eyebrow}>Learning Playlist</span>
          <h2>Network Ninja बनने का 4-step रोडमैप</h2>
          <p>
            हर module में video breakdown, whiteboard story और lab practice tasks
            ready हैं — बस रोज़ थोड़ा समय निकालो और note-taking discipline रखो.
          </p>
        </header>
        <div className={styles.modulesGrid}>
          {modules.map((module) => (
            <article key={module.title} className={styles.moduleCard}>
              <div className={styles.cardHeader}>
                <h3>{module.title}</h3>
              </div>
              <p className={styles.cardLead}>{module.description}</p>
              <ul className={styles.focusList}>
                {module.focus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="osi" className={styles.section}>
        <header className={styles.sectionHeader}>
          <span className={styles.eyebrow}>Model Mindset</span>
          <h2>OSI layers को ज़िंदगी से relate करके याद करो</h2>
          <p>
            Layer दर layer ये flow imagine करो: bits से लेकर browsers तक — हम
            hackers इसी chain में कमजोर कड़ियाँ खोजते हैं.
          </p>
        </header>
        <div className={styles.layerGrid}>
          {osiLayers.map((layer, index) => (
            <div key={layer.name} className={styles.layerCard}>
              <div className={styles.layerBadge}>Layer {index + 1}</div>
              <h3>{layer.name}</h3>
              <p className={styles.layerHint}>{layer.hint}</p>
              <code className={styles.layerProtocol}>{layer.protocol}</code>
              <p className={styles.layerTakeaway}>{layer.takeaway}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.twoCol}>
          <div className={styles.panel}>
            <h3>Daily Lab Ritual</h3>
            <p className={styles.panelLead}>
              नेटवर्क को सिर्फ पढ़ो मत — feel करो, break करो, fix करो.
            </p>
            <ul className={styles.checklist}>
              {labSteps.map((step) => (
                <li key={step}>
                  <span className={styles.checkIcon}>✔</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.panelAccent}>
            <h3>Quick Win Booster</h3>
            <p className={styles.panelLead}>
              Short bursts to keep memory fresh और interviews में चमको.
            </p>
            <ul className={styles.bulletList}>
              {quickWins.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <header className={styles.sectionHeader}>
          <span className={styles.eyebrow}>Vocabulary Boost</span>
          <h2>Glossary · जargon से मत डरो</h2>
          <p>
            Hinglish में याद करो और interviews में confidently समझाओ — यही hacker
            की असली भाषा है.
          </p>
        </header>
        <div className={styles.glossaryGrid}>
          {glossary.map((item) => (
            <article key={item.term} className={styles.glossaryCard}>
              <h3>{item.term}</h3>
              <p>{item.meaning}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.challenge}>
        <div className={styles.challengeInner}>
          <h3>Weekend Challenge · Capture the Network Story</h3>
          <ol className={styles.challengeList}>
            <li>
              Draw your home network map — devices, IPs, connections. Photo लो और
              next session में share करो.
            </li>
            <li>
              तीन protocols pick करो (HTTP, DNS, ARP) और note करो किस layer में काम
              करते हैं + एक security risk.
            </li>
            <li>
              Wireshark से 10 packets capture करो और हर header field को decode करो.
            </li>
          </ol>
          <p className={styles.challengeNote}>
            Bonus: अपने findings को थोड़ा dramatize करो — story telling से concepts
            याद रहते हैं.
          </p>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>
          अगली class तक mantra याद रखो —{" "}
          <strong>
            Observe the network, respect the protocol, then hack with ethics.
          </strong>
        </p>
        <span className={styles.footerSignature}>
          जय श्री Radhe Cyber Academy 🚀
        </span>
      </footer>
    </main>
  );
}
