const AboutPage = () => (
  <div className="page">
    <div className="about-hero">
      <h1>ABOUT CINEVAULT</h1>
      <p style={{ color: "var(--muted)", maxWidth: 500, margin: "0 auto", lineHeight: 1.7 }}>
        A personal movie management app built with React, demonstrating components, state management, routing and clean UI design.
      </p>
    </div>

    <div className="section-hd"><h2>Features</h2></div>
    <div className="about-cards">
      {[
        { icon: "⚛️", title: "React Components", desc: "Modular reusable components built with JSX — Navbar, MovieCard, StatBar, Modal, and Toast." },
        { icon: "🗄️", title: "State Management", desc: "useState Hook manages the movie list with full CRUD: Add, Edit, Delete, and Favourite toggle." },
        { icon: "📡", title: "Props & Data Flow", desc: "Unidirectional data flow — state lives in App, flows down to components via props, events bubble up." },
        { icon: "🗺️", title: "React Router", desc: "Client-side routing across Home, Movie Detail, Favourites, and About pages with HashRouter." },
        { icon: "🎨", title: "UI Design", desc: "Dark cinema aesthetic with Bebas Neue display font, gold accents, smooth animations, and a responsive grid." },
        { icon: "🔍", title: "Search & Filter", desc: "Real-time search by title or director combined with genre pill filters for quick discovery." },
      ].map(({ icon, title, desc }) => (
        <div className="about-card" key={title}>
          <div className="about-card-icon">{icon}</div>
          <h3>{title}</h3>
          <p>{desc}</p>
        </div>
      ))}
    </div>
    </div> 
);

export default AboutPage;
