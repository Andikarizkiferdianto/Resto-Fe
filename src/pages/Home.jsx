import { Container, Row, Col, Carousel, Card } from 'react-bootstrap';

const Home = () => {
  const menus = [
    { id: 1, name: 'Nasi Goreng Spesial', img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=500&q=80' },
    { id: 2, name: 'Mie Ayam Bakso', img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=500&q=80' },
    { id: 3, name: 'Ayam Geprek', img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=80' },
    { id: 4, name: 'Soto Ayam', img: 'https://images.unsplash.com/photo-1572656631137-7935297eff55?auto=format&fit=crop&w=500&q=80' },
    { id: 5, name: 'Es Teh Manis', img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=500&q=80' },
    { id: 6, name: 'Jus Alpukat', img: 'https://images.unsplash.com/photo-1603569283847-aa295f0d016a?auto=format&fit=crop&w=500&q=80' },
  ];

  return (
    <>
      <Carousel>
        <Carousel.Item>
          <img className="d-block w-100" src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&h=450&q=80" alt="Slide 1" style={{ objectFit: 'cover', height: '500px' }} />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&h=450&q=80" alt="Slide 2" style={{ objectFit: 'cover', height: '500px' }} />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&h=450&q=80" alt="Slide 3" style={{ objectFit: 'cover', height: '500px' }} />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=1200&h=450&q=80" alt="Slide 4" style={{ objectFit: 'cover', height: '500px' }} />
        </Carousel.Item>
      </Carousel>

      <Container className="mt-5">
        <Row className="align-items-center mb-5">
          <Col md={5} className="mb-3">
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80" alt="Restoran" className="img-fluid shadow-sm" style={{ borderRadius: '20px' }} />
          </Col>
          <Col md={7}>
            <h2>Selamat Datang di Restoran Mini Course</h2>
            <p className="text-muted" style={{ lineHeight: '1.8' }}>
              Restoran Mini Course telah berdiri sejak tahun 1999 hingga saat ini. Kami bergerak dibagian mengelola makanan bintang lima dengan harga yang merakyat, dimana alasan untuk mendirikan rumah makan ini karena seiring perkembangan jaman kebanyakan orang menginginkan makanan mewah dengan harga yang terjangkau.
            </p>
          </Col>
        </Row>

        <div className="text-center mb-4 mt-5">
          <h3 className="fw-bold">Daftar Menu Kami</h3>
        </div>
        
        <Row className="justify-content-center">
          {menus.map((menu) => (
            <Col md={4} lg={2} sm={6} xs={6} className="mb-4" key={menu.id}>
              <Card className="menu-card h-100 border-0 shadow-sm">
                <Card.Img variant="top" src={menu.img} style={{ height: '140px', objectFit: 'cover' }} />
                <Card.Body className="text-center p-2">
                  <Card.Title style={{ fontSize: '15px' }} className="mt-2 fw-semibold">{menu.name}</Card.Title>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
};
export default Home;