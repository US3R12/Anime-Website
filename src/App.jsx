import './App.css'
import Header from "./Header.jsx";
import Content from "./Content.jsx";
import Animedata from "./Animedata.jsx";

function App() {
    const DataElements = Animedata.map((content) => {
        return (
            <Content
                key={content.id}   // ✅ lowercase key
                img={content.img}
                title={content.title}
                genre={content.genre}
                episodes={content.episodes}
                link={content.link}   // ✅ match prop name
            />
        );
    });

    return (
        <>
            <div className="min-h-screen bg-gradient-to-r from-gray-900 via-gray-800 to-black">
                <Header />
                <main className="flex flex-wrap gap-6 justify-center p-6">
                    {DataElements}
                </main>
            </div>
        </>
    );
}

export default App;
