export default function Content(props) {
    return (
        <>
            <div className="group relative w-72 h-[420px] rounded-lg overflow-hidden shadow-lg transition-transform duration-300 transform hover:scale-105">

                {/* Image */}
                <img
                    className="w-full h-full object-cover"
                    src={props.img}
                    alt={props.title}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 z-10"></div>

                {/* Text Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white opacity-0 group-hover:opacity-100 transition duration-300 z-20">
                    <h2 className="text-xl font-bold">{props.title}</h2>
                    <p className="text-gray-400 text-sm">Genre: {props.genre}</p>
                    <p className="text-sm text-gray-300">Episodes: {props.episodes}</p>
                    <a
                        className="text-blue-400 text-sm hover:underline"
                        href={props.link}
                        target="_blank"
                        rel="noreferrer"
                    >
                        Go to Anime
                    </a>
                </div>
            </div>

        </>
    );
}
