"use client"

import { useState, useEffect } from "react"

export default function VideoSection() {
    const [visibleCount, setVisibleCount] = useState(5)
    const [activeIndex, setActiveIndex] = useState(null)

    const sections = [
        {
            image: "https://res.cloudinary.com/dmqx2igt3/image/upload/v1775832513/Snapshot_18_kw4bte.png",
            video: "https://www.youtube.com/embed/r8Fz-24RUlk",
            name: "Smart Space ADU",
            location: "Redwood City (CA)",
            highlights: [
                "Smart layout",
                "Tech integration",
                "Efficient design",
            ],
        },
              {
            image: "https://res.cloudinary.com/dmqx2igt3/image/upload/v1775833052/Snapshot_20_xyshzh.png",
            video: "https://www.youtube.com/embed/hqBvN1X-aNk",
            name: "Stylish ADU Design",
            location: "San Bruno (CA)",
            highlights: [
                "Stylish interiors",
                "Compact design",
                "Modern finish",
            ],
        },
        {
            image: "https://res.cloudinary.com/dmqx2igt3/image/upload/v1775832750/Snapshot_19_ugqdn8.png",
            video: "https://www.youtube.com/embed/2FKzhvhk44I",
            name: "Modern Living Unit",
            location: "Berkeley (CA)",
            highlights: [
                "Modern architecture",
                "Efficient space",
                "Eco-friendly",
            ],
        },
        {
            image: "https://res.cloudinary.com/dmqx2igt3/image/upload/v1775832513/Snapshot_18_kw4bte.png",
            video: "https://www.youtube.com/embed/k09QgTUXuaY",
            name: "Luxury Compact Home",
            location: "Cupertino (CA)",
            highlights: [
                "Luxury interiors",
                "Compact footprint",
                "Smart systems",
            ],
        },
        {
            image: "https://res.cloudinary.com/dmqx2igt3/image/upload/v1775832337/sahshskhasjda_iytmrt.jpg",
            video: "https://www.youtube.com/embed/Q5-LUSY3a3k",
            name: "Premium ADU Build",
            location: "Oakland (CA)",
            highlights: [
                "Premium quality",
                "Stylish design",
                "Durable materials",
            ],
        },
        {
            image: "https://res.cloudinary.com/dmqx2igt3/image/upload/v1775831836/a_qwssjp.png",
            video: "https://www.youtube.com/embed/M8MDHK9zZYA",
            name: "Open Concept ADU",
            location: "San Mateo (CA)",
            highlights: ["Open concept", "Large windows", "Modern style"],
        },
        {
            image: "https://res.cloudinary.com/dmqx2igt3/image/upload/v1775828635/21_b062wu.jpg",
            video: "https://www.youtube.com/embed/vuSILdpvQWs",
            name: "Modern Residential Haven",
            location: "California (CA)",
            highlights: [
                "Open floor plans",
                "Smart home technology",
                "Natural lighting optimization",
            ],
        },
        {
            image: "https://res.cloudinary.com/dmqx2igt3/image/upload/v1775828635/21_b062wu.jpg",
            video: "https://www.youtube.com/embed/U1huO8s-ug8",
            name: "Luxury Backyard ADU",
            location: "Los Altos (CA)",
            highlights: [
                "Premium interiors",
                "Energy efficient design",
                "Private outdoor space",
            ],
        },
        {
            image: "https://res.cloudinary.com/dmqx2igt3/image/upload/v1775830277/upload_7_arhtde.jpg",
            video: "https://www.youtube.com/embed/Ey_CmmIWx_4",
            name: "Compact Smart Living",
            location: "Fremont (CA)",
            highlights: [
                "Space-saving layout",
                "Modern kitchen",
                "High ceilings",
            ],
        },
        {
            image: "https://framerusercontent.com/images/R6D8g0hJO70FIw2P24sDil4hQE.jpg",
            video: "https://www.youtube.com/embed/ef_opYaChTs",
            name: "Urban ADU Design",
            location: "San Jose (CA)",
            highlights: [
                "Minimalist design",
                "Efficient space usage",
                "Modern finishes",
            ],
        },
        {
            image: "https://res.cloudinary.com/dmqx2igt3/image/upload/v1775831838/b_xaitxm.png",
            video: "https://www.youtube.com/embed/8xNJVQqnBxI",
            name: "Affordable ADU Living",
            location: "Milpitas (CA)",
            highlights: [
                "Budget-friendly",
                "Efficient design",
                "Modern utilities",
            ],
        },
        {
            image: "https://framerusercontent.com/images/imeGY2vfUgRsiDyE7riyu0oqGoc.jpg",
            video: "https://www.youtube.com/embed/nqHXCSsP7to",
            name: "Backyard Studio ADU",
            location: "Sunnyvale (CA)",
            highlights: [
                "Studio layout",
                "Natural lighting",
                "Affordable build",
            ],
        },
        {
            image: "https://res.cloudinary.com/dmqx2igt3/image/upload/v1775828841/Upload_mfnp7e.jpg",
            video: "https://www.youtube.com/embed/ICJjFwzrLh0",
            name: "Family ADU Space",
            location: "Santa Clara (CA)",
            highlights: [
                "Family-friendly",
                "Spacious interiors",
                "Private entry",
            ],
        },
        {
            image: "https://res.cloudinary.com/dmqx2igt3/image/upload/v1775829001/upload_3_jeyb8i.jpg",
            video: "https://www.youtube.com/embed/NpdiSVMLe6M",
            name: "Modern Minimal ADU",
            location: "Palo Alto (CA)",
            highlights: [
                "Clean architecture",
                "Minimalist interiors",
                "Efficient layout",
            ],
        },
        {
            image: "https://res.cloudinary.com/dmqx2igt3/image/upload/v1775829335/_DSC0493-HDR_npamk8.jpg",
            video: "https://www.youtube.com/embed/cZEroF4FJwU",
            name: "Elegant Backyard Unit",
            location: "Mountain View (CA)",
            highlights: [
                "Elegant finishes",
                "Green building",
                "Compact luxury",
            ],
        },
        {
            image: "https://res.cloudinary.com/dmqx2igt3/image/upload/v1775829486/upload_5_aixbfg.jpg",
            video: "https://www.youtube.com/embed/1WXvItTR02M",
            name: "Cozy Backyard Home",
            location: "Hayward (CA)",
            highlights: ["Cozy feel", "Functional layout", "Modern interiors"],
        },
        {
            image: "https://res.cloudinary.com/dmqx2igt3/image/upload/v1775829988/upload_6_qqzpkr.jpg",
            video: "https://www.youtube.com/embed/OjN0Y_kQFIA",
            name: "Functional Backyard Unit",
            location: "Daly City (CA)",
            highlights: [
                "Functional layout",
                "Modern kitchen",
                "Efficient use",
            ],
        },
        {
            image: "https://res.cloudinary.com/dmqx2igt3/image/upload/v1775829486/upload_5_aixbfg.jpg",
            video: "https://www.youtube.com/embed/41Fi6Gg-NGg",
            name: "Signature ADU Project",
            location: "Los Altos (CA)",
            highlights: [
                "Signature design",
                "High-end finish",
                "Spacious feel",
            ],
        },
    ]
    // 🔥 FIXED LOAD MORE FUNCTION
    const handleLoadMore = () => {
        setVisibleCount((prev) => {
            const next = prev + 5
            return next > sections.length ? sections.length : next
        })
    }

    const isAllLoaded = visibleCount >= sections.length

    return (
        <div style={styles.wrapper}>
            <div style={styles.container}>
                {sections.slice(0, visibleCount).map((item, index) => (
                    <Section
                        key={index}
                        data={item}
                        index={index}
                        activeIndex={activeIndex}
                        setActiveIndex={setActiveIndex}
                    />
                ))}
            </div>

            {/* ✅ SHOW BUTTON ONLY WHEN NEEDED */}
            {!isAllLoaded && (
                <div style={{ textAlign: "center", marginTop: "20px" }}>
                    <button onClick={handleLoadMore} style={styles.button}>
                        Load More
                    </button>
                </div>
            )}
        </div>
    )
}

// 🔥 COMPONENT (same as before)
function Section({ data, index, activeIndex, setActiveIndex }) {
    const isPlaying = activeIndex === index

    return (
        <div style={styles.sectionWrapper}>
            <div>
                {isPlaying ? (
                    <iframe
                        src={data.video + "?autoplay=1"}
                        style={styles.video}
                        allow="autoplay; encrypted-media"
                        allowFullScreen
                    />
                ) : (
                    <div
                        style={styles.thumbnailWrapper}
                        onClick={() => setActiveIndex(index)}
                    >
                        <img src={data.image} style={styles.image} />
                        <div style={styles.playButton}>▶</div>
                    </div>
                )}
            </div>

            <div style={styles.infoSection}>
                <div style={styles.infoGrid}>
                    <div>
                        <p style={styles.text}>{data.name}</p>
                    </div>

                    <div>
                        <p style={styles.heading}>LOCATION:</p>
                        <p style={styles.text}>{data.location}</p>
                    </div>

                    <div>
                        <p style={styles.heading}>KEY HIGHLIGHTS:</p>
                        <ul
                            style={{
                                ...styles.list,
                                listStyleType: "disc",
                                paddingLeft: "20px",
                            }}
                        >
                            {data.highlights.map((h, i) => (
                                <li key={i} style={{ color: "#1f4e79" }}>
                                    {h}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}

const styles = {
    wrapper: {
        width: "100%",
        backgroundColor: "#f8f1ee",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "20px",
    },
    container: {
        width: "100%",
        maxWidth: "1200px",
    },
    sectionWrapper: {
        marginBottom: "40px",
    },
    image: {
        width: "100%",
        height: "350px",
        objectFit: "cover",
    },
    video: {
        width: "100%",
        height: "350px",
        border: "none",
    },
    thumbnailWrapper: {
        position: "relative",
        cursor: "pointer",
    },
    playButton: {
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        fontSize: "40px",
        color: "#fff",
        background: "rgba(0,0,0,0.5)",
        borderRadius: "50%",
        padding: "10px 15px",
    },
    infoSection: {
        backgroundColor: "#d9d2cd",
        padding: "20px",
    },
    infoGrid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gap: "40px",
    },
    heading: {
        fontWeight: "700",
        fontSize: "14px",
        color: "#1f4e79",
    },
    text: {
        fontSize: "14px",
        color: "#1f4e79",
    },
    list: {
        paddingLeft: "18px",
    },
    button: {
        padding: "10px 20px",
        fontSize: "16px",
        cursor: "pointer",
        backgroundColor: "#1f4e79",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
    },
}
