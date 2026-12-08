import { useMemo, useState } from "react";
import {
  ArrowDownLeft, ArrowUpRight, Bell, Check, ChevronDown, CircleHelp,
  Copy, ExternalLink, Eye, FileText, Filter, Home, Link2, Menu,
  MoreHorizontal, Plus, Search, Settings, ShoppingBag, Sparkles,
  TrendingUp, Wallet, X, Zap
} from "lucide-react";

type PaymentLink = {
  id: number;
  title: string;
  amount: string;
  currency: string;
  clicks: number;
  status: "Active" | "Draft";
  slug: string;
};

const initialLinks: PaymentLink[] = [
  { id: 1, title: "Design consultation", amount: "75.00", currency: "USDC", clicks: 128, status: "Active", slug: "design-session" },
  { id: 2, title: "Community support", amount: "10.00", currency: "USDC", clicks: 86, status: "Active", slug: "support" },
  { id: 3, title: "UI starter kit", amount: "24.00", currency: "USDC", clicks: 54, status: "Active", slug: "ui-starter-kit" },
];

const transactions = [
  { name: "Design consultation", date: "Today, 10:42 AM", amount: "+75.00", asset: "USDC", status: "Completed", initials: "DC" },
  { name: "Community support", date: "Yesterday, 4:18 PM", amount: "+10.00", asset: "USDC", status: "Completed", initials: "CS" },
  { name: "UI starter kit", date: "Yesterday, 11:06 AM", amount: "+24.00", asset: "USDC", status: "Completed", initials: "UI" },
  { name: "Design consultation", date: "Dec 05, 2:31 PM", amount: "+75.00", asset: "USDC", status: "Completed", initials: "DC" },
];

type Page = "Overview" | "Payment links" | "Transactions" | "Storefront";

function App() {
  const [page, setPage] = useState<Page>("Overview");
  const [links, setLinks] = useState(initialLinks);
  const [modalOpen, setModalOpen] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [copied, setCopied] = useState<number | null>(null);

  const filteredLinks = useMemo(
    () => links.filter((link) => link.title.toLowerCase().includes(search.toLowerCase())),
    [links, search],
  );

  function createLink(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim() || !amount.trim() || Number(amount) <= 0) return;
    const slug = title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    setLinks((current) => [
      { id: Date.now(), title: title.trim(), amount: Number(amount).toFixed(2), currency: "USDC", clicks: 0, status: "Draft", slug },
      ...current,
    ]);
    setTitle("");
    setAmount("");
    setModalOpen(false);
    setPage("Payment links");
  }

  async function copyLink(id: number, slug: string) {
    try {
      await navigator.clipboard.writeText(`https://lumenlink.app/pay/${slug}`);
      setCopied(id);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
    }
  }

  const navItems: { label: Page; icon: typeof Home }[] = [
    { label: "Overview", icon: Home },
    { label: "Payment links", icon: Link2 },
    { label: "Transactions", icon: ArrowDownLeft },
    { label: "Storefront", icon: ShoppingBag },
  ];

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Zap size={21} fill="currentColor" /></div>
          <span>Lumen<span className="brand-light">Link</span></span>
          <button className="icon-button mobile-close" onClick={() => setMobileNav(false)} aria-label="Close menu"><X size={19} /></button>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <div className="workspace-switch">
          <div className="avatar creator-avatar">JL</div>
          <div className="workspace-copy"><strong>Joyful Labs</strong><span>Creator workspace</span></div>
          <ChevronDown size={16} className="muted-icon" />
        </div>
        <nav className="side-nav" aria-label="Main navigation">
          <div className="nav-caption">MENU</div>
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-item ${page === label ? "active" : ""}`} onClick={() => { setPage(label); setMobileNav(false); }}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
              {label === "Payment links" && <span className="nav-count">{links.length}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon"><CircleHelp size={18} /></div>
            <strong>Need a hand?</strong>
            <p>Explore the guide to get started with LumenLink.</p>
            <button onClick={() => setPage("Storefront")}>Explore guide <ExternalLink size={13} /></button>
          </div>
          <button className="nav-item settings-link" onClick={() => setPage("Storefront")}><Settings size={18} /> <span>Settings</span></button>
          <div className="profile-row">
            <div className="avatar profile-avatar">JL</div>
            <div className="workspace-copy"><strong>Joyful Labs</strong><span>Owner</span></div>
            <MoreHorizontal size={19} className="muted-icon" />
          </div>
        </div>
      </aside>

      {mobileNav && <button className="nav-scrim" onClick={() => setMobileNav(false)} aria-label="Close navigation" />}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu" onClick={() => setMobileNav(true)} aria-label="Open menu"><Menu size={21} /></button>
            <div className="breadcrumb">Workspace <span>/</span> <strong>{page}</strong></div>
          </div>
          <div className="topbar-actions">
            <span className="demo-pill"><span /> Demo environment</span>
            <button className="icon-button notification-button" aria-label="Notifications"><Bell size={19} /><i /></button>
            <div className="top-avatar">JL</div>
          </div>
        </header>

        <div className="page-content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow"><Sparkles size={14} /> YOUR CREATOR SPACE</div>
              <h1>{page === "Overview" ? "Good morning, Joyful Labs" : page}</h1>
              <p className="page-subtitle">{page === "Overview" ? "Here's what's happening with your creator business." : page === "Payment links" ? "Create, organize, and share your payment links." : page === "Transactions" ? "Keep track of payments made through your links." : "Your digital products and creator resources in one place."}</p>
            </div>
            <button className="primary-button" onClick={() => setModalOpen(true)}><Plus size={17} /> Create payment link</button>
          </div>

          <div className="notice-banner">
            <div className="notice-symbol"><Zap size={17} /></div>
            <div><strong>You're exploring the LumenLink preview</strong><p>This dashboard uses sample data. Stellar wallet connection and live payments are not enabled yet.</p></div>
            <span className="preview-label">PREVIEW</span>
          </div>

          {page === "Overview" && <>
            <section className="stats-grid">
              <StatCard label="Total received" value="$1,284.50" change="+12.8%" note="vs. previous month" icon={<Wallet size={18} />} />
              <StatCard label="Successful payments" value="48" change="+8.2%" note="vs. previous month" icon={<ArrowDownLeft size={18} />} />
              <StatCard label="Active payment links" value={String(links.filter((l) => l.status === "Active").length)} change="2 new" note="this month" icon={<Link2 size={18} />} />
              <StatCard label="Link visits" value="1,906" change="+18.4%" note="vs. previous month" icon={<Eye size={18} />} />
            </section>

            <section className="content-grid">
              <div className="panel revenue-panel">
                <div className="panel-heading">
                  <div><h2>Payment activity</h2><p>Overview of your incoming payments</p></div>
                  <button className="select-button">Last 7 days <ChevronDown size={15} /></button>
                </div>
                <div className="chart-summary"><strong>$384.00</strong><span className="positive"><TrendingUp size={14} /> 14.6%</span><small>received this week</small></div>
                <div className="chart-wrap">
                  <div className="chart-y-labels"><span>$200</span><span>$150</span><span>$100</span><span>$50</span><span>$0</span></div>
                  <div className="chart-area">
                    <div className="chart-gridlines"><i /><i /><i /><i /><i /></div>
                    <svg className="activity-chart" viewBox="0 0 650 190" preserveAspectRatio="none" role="img" aria-label="Illustrative payment activity chart">
                      <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#725cf4" stopOpacity=".2" /><stop offset="100%" stopColor="#725cf4" stopOpacity="0" /></linearGradient></defs>
                      <path d="M0 150 C35 145 45 126 85 132 S145 115 175 124 S230 87 260 105 S315 116 350 82 S410 95 435 70 S495 90 520 58 S585 67 650 25 L650 190 L0 190Z" fill="url(#chartFill)" />
                      <path d="M0 150 C35 145 45 126 85 132 S145 115 175 124 S230 87 260 105 S315 116 350 82 S410 95 435 70 S495 90 520 58 S585 67 650 25" fill="none" stroke="#725cf4" strokeWidth="3" strokeLinecap="round" />
                      <circle cx="520" cy="58" r="5" fill="#fff" stroke="#725cf4" strokeWidth="3" />
                    </svg>
                    <div className="chart-x-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
                  </div>
                </div>
              </div>

              <div className="panel wallet-panel">
                <div className="panel-heading"><div><h2>Wallet overview</h2><p>Connected wallet</p></div><button className="more-button" aria-label="More wallet options"><MoreHorizontal size={19} /></button></div>
                <div className="wallet-card">
                  <div className="wallet-card-top"><span><span className="stellar-dot">✦</span> Stellar network</span><span className="wallet-demo-tag">DEMO</span></div>
                  <div className="wallet-balance-label">Available balance</div>
                  <div className="wallet-balance">2,450.00 <small>USDC</small></div>
                  <div className="wallet-address">G...7K2M <Copy size={13} /></div>
                </div>
                <div className="wallet-foot"><span className="wallet-status-dot" /> Sample wallet · Not connected <button onClick={() => setPage("Storefront")}>Learn more</button></div>
              </div>
            </section>

            <section className="panel transactions-panel">
              <div className="panel-heading"><div><h2>Recent transactions</h2><p>Your latest incoming payments</p></div><button className="text-button" onClick={() => setPage("Transactions")}>View all <ArrowUpRight size={15} /></button></div>
              <TransactionTable />
            </section>
          </>}

          {page === "Payment links" && <section className="panel list-panel">
            <div className="list-toolbar"><div><h2>Your payment links</h2><p>{links.length} links in your workspace</p></div><div className="toolbar-actions"><div className="search-box"><Search size={16} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search links..." /></div><button className="filter-button"><Filter size={16} /> Filter</button></div></div>
            <div className="link-list">
              {filteredLinks.map((link) => <div className="link-row" key={link.id}><div className="link-icon"><Link2 size={18} /></div><div className="link-main"><strong>{link.title}</strong><span>lumenlink.app/pay/{link.slug}</span></div><div className="link-amount">{link.amount} <small>{link.currency}</small></div><div className="link-clicks">{link.clicks} visits</div><span className={`status-tag ${link.status === "Active" ? "status-active" : "status-draft"}`}>{link.status}</span><button className="copy-button" onClick={() => copyLink(link.id, link.slug)}>{copied === link.id ? <Check size={15} /> : <Copy size={15} />} {copied === link.id ? "Copied" : "Copy"}</button></div>)}
              {filteredLinks.length === 0 && <div className="empty-state"><Link2 size={25} /><strong>No matching links</strong><span>Try another search or create a new payment link.</span></div>}
            </div>
          </section>}

          {page === "Transactions" && <section className="panel transactions-panel"><div className="panel-heading"><div><h2>All transactions</h2><p>Sample transaction activity for your workspace</p></div><button className="filter-button"><Filter size={16} /> Filter</button></div><TransactionTable /></section>}

          {page === "Storefront" && <section className="panel getting-started"><div className="getting-icon"><ShoppingBag size={25} /></div><h2>Your storefront is on the roadmap</h2><p>We're preparing a simple way to present digital products, accept Stellar payments, and deliver gated downloads after payment verification.</p><div className="roadmap-list"><div><span>01</span><div><strong>Creator storefront</strong><small>Organize your digital products and offers.</small></div><em>Planned</em></div><div><span>02</span><div><strong>Stellar wallet connection</strong><small>Connect a wallet without sharing secret keys.</small></div><em>Planned</em></div><div><span>03</span><div><strong>Verified payment delivery</strong><small>Verify testnet payments before unlocking content.</small></div><em>Planned</em></div></div></section>}
          <footer className="footer"><span>© 2026 LumenLink · Built for creators</span><span><span className="footer-dot" /> Preview version <span className="footer-separator">·</span> Powered by Stellar <span className="stellar-dot">✦</span></span></footer>
        </div>
      </main>

      {modalOpen && <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setModalOpen(false); }}><form className="create-modal" onSubmit={createLink}><div className="modal-heading"><div><span className="eyebrow">NEW PAYMENT LINK</span><h2>Create a payment link</h2><p>Set up a shareable link for your offer.</p></div><button type="button" className="icon-button" onClick={() => setModalOpen(false)} aria-label="Close"><X size={19} /></button></div><label htmlFor="link-title">What are you collecting payment for?</label><input id="link-title" className="form-input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Design consultation" required maxLength={60} /><label htmlFor="link-amount">Amount (USDC)</label><div className="amount-input"><span>$</span><input id="link-amount" type="number" min="0.01" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" required /></div><div className="modal-note"><Zap size={15} /> This creates a local draft only. No payment will be collected.</div><div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setModalOpen(false)}>Cancel</button><button type="submit" className="primary-button"><Plus size={16} /> Create draft</button></div></form></div>}
    </div>
  );
}

function StatCard({ label, value, change, note, icon }: { label: string; value: string; change: string; note: string; icon: React.ReactNode }) {
  return <div className="stat-card"><div className="stat-top"><span>{label}</span><div className="stat-icon">{icon}</div></div><div className="stat-value">{value}</div><div className="stat-bottom"><span className="stat-change">{change}</span><span>{note}</span></div></div>;
}

function TransactionTable() {
  return <div className="table-scroll"><table className="transaction-table"><thead><tr><th>PAYMENT</th><th>DATE</th><th>AMOUNT</th><th>STATUS</th><th></th></tr></thead><tbody>{transactions.map((tx, i) => <tr key={i}><td><div className="transaction-name"><div className="transaction-avatar">{tx.initials}</div><strong>{tx.name}</strong></div></td><td className="date-cell">{tx.date}</td><td className="amount-cell">{tx.amount} <small>{tx.asset}</small></td><td><span className="transaction-status"><i />{tx.status}</span></td><td><button className="row-more" aria-label="Transaction details"><MoreHorizontal size={18} /></button></td></tr>)}</tbody></table></div>;
}

export default App;