import { useState } from 'react';
import { Container, Row, Col, Card, Tab, Tabs, Form, InputGroup, Button } from 'react-bootstrap';

const ProductPage = () => {
  //STATE MANAGEMENT: Untuk Menyimpan kata kunci, tab aktif, dan halaman ke-berapa
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('semua');
  const [currentPage, setCurrentPage] = useState(1);
  
  // Batas item per halaman
  const itemsPerPage = 6; 

  const allMenus = [
    { id: 1, name: 'Nasi Goreng Spesial', category: 'makanan', price: 'Rp 25.000', desc: 'Nasi goreng dengan telur, ayam suwir, dan sayuran segar', img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=500&q=80' },
    { id: 2, name: 'Mie Ayam Bakso', category: 'makanan', price: 'Rp 18.000', desc: 'Mie ayam klasik dengan bakso sapi pilihan dan pangsit goreng', img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=500&q=80' },
    { id: 3, name: 'Ayam Geprek', category: 'makanan', price: 'Rp 15.000', desc: 'Ayam crispy dengan sambal geprek pedas level 1-10', img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=80' },
    { id: 4, name: 'Soto Ayam', category: 'makanan', price: 'Rp 20.000', desc: 'Soto ayam khas Jawa dengan kuah kuning gurih dan emping', img: 'https://images.unsplash.com/photo-1572656631137-7935297eff55?auto=format&fit=crop&w=500&q=80' },
    { id: 5, name: 'Es Teh Manis', category: 'minuman', price: 'Rp 5.000', desc: 'Teh manis dingin segar, teman makan yang pas', img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=500&q=80' },
    { id: 6, name: 'Jus Alpukat', category: 'minuman', price: 'Rp 12.000', desc: 'Jus alpukat murni dengan susu kental manis', img: 'https://images.unsplash.com/photo-1603569283847-aa295f0d016a?auto=format&fit=crop&w=500&q=80' },
    { id: 7, name: 'Sate Ayam Madura', category: 'makanan', price: 'Rp 22.000', desc: 'Sate ayam full daging dengan bumbu kacang kental', img: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=500&q=80' },
    { id: 8, name: 'Rendang Daging', category: 'makanan', price: 'Rp 30.000', desc: 'Rendang sapi empuk bumbu meresap khas Padang', img: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=500&q=80' },
    { id: 9, name: 'Gado-Gado', category: 'makanan', price: 'Rp 16.000', desc: 'Sayuran rebus segar disiram bumbu kacang legit', img: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=500&q=80' },
    { id: 10, name: 'Es Campur', category: 'minuman', price: 'Rp 15.000', desc: 'Es serut dengan aneka topping buah dan sirup', img: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=500&q=80' },
    { id: 11, name: 'Kopi Susu Gula Aren', category: 'minuman', price: 'Rp 18.000', desc: 'Kopi espresso dengan susu segar dan gula aren asli', img: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=500&q=80' },
    { id: 12, name: 'Es Jeruk Peras', category: 'minuman', price: 'Rp 10.000', desc: 'Jeruk peras murni dengan es batu segar', img: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=500&q=80' },
  ];

  // LOGIC FILTERING: Saring data berdasarkan tab kategori & teks pencarian
  const filteredByCategory = activeTab === 'semua' 
    ? allMenus 
    : allMenus.filter(m => m.category === activeTab);
    
  const finalFilteredData = filteredByCategory.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // LOGIC PAGINATION: Motong array data jadi per 6 item
  const totalPages = Math.ceil(finalFilteredData.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = finalFilteredData.slice(indexOfFirstItem, indexOfLastItem);

  // Kalau ngetik di kolom search atau pindah kategori, halamannya di-reset ke 1
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleTabChange = (k) => {
    setActiveTab(k);
    setCurrentPage(1);
  };

  // GENERATE TOMBOL PAGINATION OTOMATIS
  const paginationButtons = [];
  for (let i = 1; i <= totalPages; i++) {
    paginationButtons.push(
      <Button 
        key={i}
        variant={currentPage === i ? "danger" : "outline-secondary"} 
        className="mx-1 px-3"
        onClick={() => setCurrentPage(i)} // Fungsi buat ganti state halaman
      >
        {i}
      </Button>
    );
  }

  // Komponen cetak menu
  const renderMenuItems = () => {
    if (currentItems.length === 0) {
      return <p className="text-center mt-5 text-muted">Menu tidak ditemukan.</p>;
    }

    return (
      <Row className="mt-4">
        {currentItems.map((menu) => (
          <Col md={6} lg={4} className="mb-4" key={menu.id}>
            <Card className="menu-card h-100 shadow-sm border-0">
              <Card.Img variant="top" src={menu.img} style={{ height: '200px', objectFit: 'cover' }} />
              <Card.Body className="d-flex flex-column text-start">
                <Card.Title className="fw-bold">{menu.name}</Card.Title>
                <Card.Text className="text-muted flex-grow-1" style={{ fontSize: '14px' }}>
                  {menu.desc}
                </Card.Text>

                <div className="d-flex justify-content-between align-items-center mb-3 mt-2">
                  <div className="d-flex align-items-center fw-semibold">
                    <span className="text-muted" style={{ cursor: 'pointer' }}>-</span>
                    <span className="mx-3">1</span>
                    <span className="text-success" style={{ cursor: 'pointer' }}>+</span>
                  </div>
                  <span className="fw-bold text-dark" style={{ fontSize: '15px' }}>{menu.price}</span>
                </div>

                <Button variant="danger" className="w-100 fw-semibold">
                  🛒 Beli
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    );
  };

  return (
    <Container className="mt-5 pt-4">
      <Row className="justify-content-center mb-4">
        <Col md={12}>
          <InputGroup className="shadow-sm">
            <InputGroup.Text className="bg-white border-end-0">🔍</InputGroup.Text>
            <Form.Control
              type="text"
              placeholder="Cari nama makanan..."
              className="border-start-0 ps-0"
              value={searchTerm}
              onChange={handleSearch}
            />
          </InputGroup>
        </Col>
      </Row>

      <Tabs 
        activeKey={activeTab} 
        onSelect={handleTabChange} 
        id="menu-tabs" 
        className="justify-content-center mb-3"
      >
        <Tab eventKey="semua" title="Semua Menu">{renderMenuItems()}</Tab>
        <Tab eventKey="makanan" title="Makanan">{renderMenuItems()}</Tab>
        <Tab eventKey="minuman" title="Minuman">{renderMenuItems()}</Tab>
      </Tabs>

       {/* Tampilkan pagination kalau total halamannya lebih dari 1 */}
      {totalPages > 1 && (
        <div className="d-flex justify-content-center mt-4 mb-5">
          {paginationButtons}
        </div>
      )}
    </Container>
  );
};

export default ProductPage;