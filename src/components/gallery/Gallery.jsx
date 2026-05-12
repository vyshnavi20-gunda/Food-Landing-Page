const Gallery = () => {
    return (
        <section className="py-20 px-5">
            <div className="max-w-7xl mx-auto">

                <h1 className="text-5xl font-bold mb-10">
                    Gallery
                </h1>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                    <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836" className="rounded-2xl" />
                    <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c" className="rounded-2xl" />
                    <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1" className="rounded-2xl" />
                    <img src="https://images.unsplash.com/photo-1482049016688-2d3e1b311543" className="rounded-2xl" />
                </div>

            </div>
        </section>
    );
};

export default Gallery;