const Booking = () => {
    return (
        <section className="py-20 px-5">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">

                <img
                    src="https://images.unsplash.com/photo-1552566626-52f8b828add9"
                    alt=""
                    className="rounded-3xl"
                />

                <div className="flex flex-col justify-center">
                    <h1 className="text-5xl font-bold">
                        Book Table & Enjoy
                    </h1>

                    <p className="text-gray-400 mt-5">
                        Experience luxury dining with premium
                        ambience and delicious dishes.
                    </p>

                    <button className="mt-8 bg-orange-500 w-fit px-6 py-3 rounded-full">
                        Book Now
                    </button>
                </div>

            </div>
        </section>
    );
};

export default Booking;