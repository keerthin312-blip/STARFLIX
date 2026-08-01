import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Carousel, Container, Row, Col, Button, Badge } from "react-bootstrap";
import { FaPlay, FaHeart, FaShareAlt, FaStar, FaFacebookF, FaTwitter, FaGooglePlusG, FaYoutube } from "react-icons/fa";
import 'bootstrap/dist/css/bootstrap.min.css';


import '../Styles/Common.css';

function MovieCarousel() {
    const [activeShareIndex, setActiveShareIndex] = useState(null);

    const handleWatchTrailer = () => {
        alert('Watching trailer...');
    };

    const handleAddToFavorite = (movieTitle) => {
        alert(`${movieTitle} added to favorites!`);
    };

    // Toggle share icons for current movie
    const handleShareToggle = (index) => {
        setActiveShareIndex(activeShareIndex === index ? null : index);
    };

    const movies = [
        {
            title: "WARFARE",
            description:
                "Written and directed by Iraq War veteran Ray Mendoza and Alex Garland (Civil War, 28 Days Later), Warfare embeds audiences with a platoon of American Navy SEALs on a surveillance mission gone wrong in insurgent territory. A visceral, boots-on-the-ground story of modern warfare and brotherhood, told like never before: in real-time and based on the memory of the people who lived it.",
            tags: ["Drama", "Action", "War"],
            rating: "8.4/10",
            runtime: "1h 38mins",
            certificate: "A",
            poster: "Images/warfare.jpg",
        },
        {
            title: "CHHAAVA",
            description:
                "After Chhatrapati Shivaji Maharaj's death, the Mughals aim to expand into the Deccan, only to face his fearless son, Chhatrapati Sambhaji Maharaj. Chhaava, inspired by Shivaji Sawant's novel, chronicles Chhatrapati Sambhaji Maharaj's unwavering resistance against Aurangzeb, marked by courage, strategy, and betrayal.",
            tags: ["Drama", "Action", "Historical"],
            rating: "9.2/10",
            runtime: "2h 41mins",
            certificate: "UA",
            poster: "Images/chhaava.png",
        },
        {
            title: "MAD SQUARE",
            description:
                "Mad Square is a Telugu movie starring Narne Nithin, Sangeeth Shobhan, Ram Nithin and Priyanka Jawalkar in prominent roles. It is written and directed by Kalyan Shankar.",
            tags: ["Drama", "Comedy"],
            rating: "8.4/10",
            runtime: "2h 7mins",
            certificate: "UA",
            poster: "Images/mad-square.png",
        },
    ];

    return (
        <div
            className='d-flex align-items-center'
            style={{
                height: '100vh',
                backgroundImage: "url('images/background.png')",
                backgroundSize: 'cover'
            }}
        >
            <Carousel indicators={false} className='w-100'>
                {movies.map((movie, index) => (
                    <Carousel.Item key={index}>
                        <Container fluid className="text-white w-75 p-3 mx-auto">
                            <Row className="align-items-center">

                                <Col md={8} className="px-5">
                                    {/* Tags */}
                                    <div className="mb-2">
                                        {movie.tags.map((tag, i) => (
                                            <Badge
                                                key={i}
                                                bg={i === 0 ? "primary" : i === 1 ? "warning" : "danger"}
                                                text={i === 1 ? "dark" : "light"}
                                                className="me-2"
                                            >
                                                {tag}
                                            </Badge>
                                        ))}
                                    </div>

                                    {/* Movie Title */}
                                    <h1>{movie.title}</h1>

                                    {/* Description */}
                                    <p>{movie.description}</p>

                                    {/* Buttons */}
                                    <div className="d-flex flex-row mb-3 align-items-center gap-2">
                                        <Button
                                            variant="primary"
                                            className='d-flex align-items-center gap-2'
                                            onClick={handleWatchTrailer}
                                        >
                                            <FaPlay /> Watch Trailer
                                        </Button>

                                        <Button
                                            variant="outline-light"
                                            className='d-flex align-items-center gap-2'
                                            onClick={() => handleAddToFavorite(movie.title)}
                                        >
                                            <FaHeart /> Add to Favorite
                                        </Button>

                                        <div className="position-relative">
                                            <Button
                                                variant="outline-light"
                                                className='d-flex align-items-center gap-2'
                                                onClick={() => handleShareToggle(index)}
                                            >
                                                <FaShareAlt /> Share
                                            </Button>

                                            {/* Social Icons (toggle visible on click) */}
                                            {activeShareIndex === index && (
                                                <div
                                                    className="d-flex gap-3 p-2 mt-2 rounded bg-info justify-content-center"
                                                    style={{
                                                        borderRadius: "10px",
                                                        position: "absolute",
                                                        zIndex: 10,
                                                        left: 0,
                                                    }}
                                                >
                                                    <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-white">
                                                        <FaFacebookF size={18} />
                                                    </a>
                                                    <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-white">
                                                        <FaTwitter size={18} />
                                                    </a>
                                                    <a href="https://plus.google.com" target="_blank" rel="noreferrer" className="text-white">
                                                        <FaGooglePlusG size={18} />
                                                    </a>
                                                    <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-white">
                                                        <FaYoutube size={18} />
                                                    </a>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Movie Info */}
                                    <div className="mb-3">
                                        <span className="me-2 text-warning">
                                            <FaStar /> {movie.rating}
                                        </span>
                                        <span className="me-2">• Run Time: {movie.runtime}</span>
                                        <span>• {movie.certificate}</span>
                                    </div>

                                    {/* More Details */}
                                    <Button
                                        variant="info"
                                        size="lg"
                                        className="fw-bold rounded-pill"
                                        href="/Moredetails"
                                    >
                                        More Details
                                    </Button>
                                </Col>

                                {/* Poster */}
                                <Col md={4} className="text-center">
                                    <img
                                        src={movie.poster}
                                        alt={`${movie.title} Poster`}
                                        className="img-fluid rounded-4 shadow"
                                    />
                                </Col>
                            </Row>
                        </Container>
                    </Carousel.Item>
                ))}
            </Carousel>
        </div>
    );
}

export default MovieCarousel;