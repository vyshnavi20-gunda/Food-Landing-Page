const Chef = () => {
    return (
        <section id="about" className="py-20 px-5">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">

                <div>
                    <h1 className="text-5xl font-bold">
                        Meet Our Chef
                    </h1>

                    <p className="text-gray-400 mt-5">
                        15+ years of experience crafting delicious
                        dishes loved by thousands of customers.
                    </p>
                </div>

                <img
                    src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf"
                    alt=""
                    className="rounded-3xl"
                />

            </div>
        </section>
    );
};

export default Chef;