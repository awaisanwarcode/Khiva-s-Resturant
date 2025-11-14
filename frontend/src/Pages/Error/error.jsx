import "./error.css"
export const ErrorPage = () => {
    return (
        <>
            <header></header>
            <main id="errorpageMain">
                <section id="errorpageSection">
                    <div id="errorDesc">
                        <h1>Something went wrong.</h1>
                        <span>
                            <p>Reloading the web may resolve the error,so reload the web & try again.you can navigate back to the home by just clicking on the button below:</p>
                            <a href="http://localhost:3000" id="errorPageHomeTag">Home</a>
                        </span>
                    </div>
                    <div className="ErrorImage">
                        <img src="https://static.vecteezy.com/system/resources/previews/023/033/009/non_2x/rocket-spaceship-fail-landing-at-space-planet-for-something-went-wrong-error-message-empty-state-illustration-vector.jpg" />
                    </div>
                </section>
            </main>
        </>
    )
}