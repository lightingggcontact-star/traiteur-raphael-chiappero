// App composition
const { useState: useStateApp } = React;

function App() {
  const [contactOpen, setContactOpen] = useStateApp(false);
  const openContact = () => setContactOpen(true);
  const closeContact = () => setContactOpen(false);

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <Header onContact={openContact} />
      <main>
        <Hero onContact={openContact} />
        <SignatureTag />
        <About onContact={openContact} />
        <SignatureDishes />
        <Services onContact={openContact} />
        <Gallery />
        <Stories />
        <Locations />
        <Instagram />
      </main>
      <Footer onContact={openContact} />
      <ContactModal open={contactOpen} onClose={closeContact} />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
