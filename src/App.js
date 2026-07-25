import React from 'react';
import { Link, Route, Routes, useParams } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import 'bootstrap/dist/css/bootstrap.min.css';

const films = [
  {
    id: 1,
    title: 'Inception',
    image: '/travel1.jpeg',
    description:
      "Dom Cobb est un voleur expérimenté, spécialisé dans l'extraction de secrets au cœur des rêves.",
    trailerUrl: 'https://www.youtube.com/embed/YoHD9XEInc0',
  },
  {
    id: 2,
    title: 'Interstellar',
    image: '/travel2.jpeg',
    description:
      "Une équipe d'explorateurs utilise un trou de ver pour tenter de sauver l'humanité.",
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
  },
  {
    id: 3,
    title: 'The Dark Knight',
    image: '/resto-fictif4.jpeg',
    description:
      'Batman affronte le Joker dans une ville au bord du chaos.',
    trailerUrl: 'https://www.youtube.com/embed/EXeTwQWrcwY',
  },
];

function Home() {
  return (
    <Container className="py-5">
      <div className="text-center mb-5">
        <h1 className="mb-2">Bienvenue sur mon application de films</h1>
        <p className="text-muted mb-0">
          Une sélection légère et simple à parcourir.
        </p>
      </div>

      <Row xs={1} md={3} className="g-4">
        {films.map((film) => (
          <Col key={film.id}>
            <Card
              as={Link}
              to={`/films/${film.id}`}
              className="h-100 text-decoration-none text-reset border-0 shadow-sm"
              style={{ borderRadius: '1rem', overflow: 'hidden' }}
            >
              <Card.Img
                variant="top"
                src={film.image}
                alt={film.title}
                style={{ height: '220px', objectFit: 'cover' }}
              />
              <Card.Body className="p-4 bg-white">
                <Card.Title>{film.title}</Card.Title>
                <Card.Text className="text-muted mb-0">
                  Cliquez pour afficher la description et la bande-annonce du film.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

function FilmDetails() {
  const { id } = useParams();
  const film = films.find((item) => item.id === Number(id));

  if (!film) {
    return (
      <Container className="py-5 text-center">
        <h1>Film introuvable</h1>
        <Button as={Link} to="/" variant="primary" className="mt-3">
          Retour à l'accueil
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Button as={Link} to="/" variant="outline-secondary" className="mb-4">
        Retour à l'accueil
      </Button>

      <Card className="border-0 shadow-sm" style={{ borderRadius: '1rem', overflow: 'hidden' }}>
        <Card.Img
          variant="top"
          src={film.image}
          alt={film.title}
          style={{ height: '360px', objectFit: 'cover' }}
        />
        <Card.Body className="p-4 bg-white">
          <Card.Title as="h2">{film.title}</Card.Title>
          <Card.Text className="text-muted">{film.description}</Card.Text>
          <div className="ratio ratio-16x9 rounded overflow-hidden">
            <iframe
              src={film.trailerUrl}
              title={`Bande-annonce ${film.title}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}

function App() {
  return (
    <div className="App" style={{ minHeight: '100vh', background: 'linear-gradient(180deg, #f8fbff 0%, #f4f7fb 100%)' }}>
      <Navbar bg="light" variant="light" expand="lg" className="border-bottom">
        <Container>
          <Navbar.Brand as={Link} to="/">
            Mon projet React
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/">
                Accueil
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/films/:id" element={<FilmDetails />} />
      </Routes>
    </div>
  );
}

export default App;
