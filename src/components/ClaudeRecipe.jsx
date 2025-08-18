const ClaudeRecipe = (props) => {
    return (<section>
        <div className="col-lg-8 my-4">
            <h4 className={`h5 ${props.isDarkMode ? 'text-warning' : 'text-success'} mb-4 fw-bold`}>
                <i className="bi bi-list-ol me-2"></i>
                Instructions
            </h4>
            <div className="instructions">
                <div className="mb-3">
                    <div className="d-flex">
                        <span
                            className={`badge ${props.isDarkMode ? 'bg-warning' : 'bg-success'}  rounded-pill me-3 mt-1`}
                        >1</span>
                        <p className="mb-0 flex-grow-1">Bring a large pot of salted water to
                            boil. Cook fettuccine according to package directions until al
                            dente. Reserve 1/2 cup of pasta water before draining.</p>
                    </div>
                </div>

                <div className="mb-3">
                    <div className="d-flex">
                           <span
                               className={`badge ${props.isDarkMode ? 'bg-warning' : 'bg-success'}  rounded-pill me-3 mt-1`}
                           >2</span>
                        <p className="mb-0 flex-grow-1">Season the diced chicken breasts
                            with salt and pepper. Heat olive oil in a large skillet over
                            medium-high heat.</p>
                    </div>
                </div>

                <div className="mb-3">
                    <div className="d-flex">
                            <span
                                className={`badge ${props.isDarkMode ? 'bg-warning' : 'bg-success'}  rounded-pill me-3 mt-1`}
                            >3</span>
                        <p className="mb-0 flex-grow-1">Add chicken to the skillet and cook
                            for 6-8 minutes until golden brown and cooked through. Remove
                            chicken and set aside.</p>
                    </div>
                </div>

                <div className="mb-3">
                    <div className="d-flex">
                            <span
                                className={`badge ${props.isDarkMode ? 'bg-warning' : 'bg-success'}  rounded-pill me-3 mt-1`}
                            >4</span>
                        <p className="mb-0 flex-grow-1">In the same skillet, add butter and
                            chopped onion. Cook for 3-4 minutes until onion is translucent.
                            Add minced garlic and cook for another minute.</p>
                    </div>
                </div>

                <div className="mb-3">
                    <div className="d-flex">
                            <span
                                className={`badge ${props.isDarkMode ? 'bg-warning' : 'bg-success'}  rounded-pill me-3 mt-1`}
                            >5</span>
                        <p className="mb-0 flex-grow-1">Pour in heavy cream and bring to a
                            gentle simmer. Let it cook for 2-3 minutes to thicken
                            slightly.</p>
                    </div>
                </div>

                <div className="mb-3">
                    <div className="d-flex">
                            <span
                                className={`badge ${props.isDarkMode ? 'bg-warning' : 'bg-success'}  rounded-pill me-3 mt-1`}
                            >6</span>
                        <p className="mb-0 flex-grow-1">Return the cooked chicken to the
                            skillet and add the drained pasta. Toss everything together.</p>
                    </div>
                </div>

                <div className="mb-3">
                    <div className="d-flex">
                            <span
                                className={`badge ${props.isDarkMode ? 'bg-warning' : 'bg-success'}  rounded-pill me-3 mt-1`}
                            >7</span>
                        <p className="mb-0 flex-grow-1">Remove from heat and stir in
                            Parmesan cheese. Add reserved pasta water if needed to achieve
                            desired consistency. Season with salt and pepper to taste.</p>
                    </div>
                </div>

                <div className="mb-3">
                    <div className="d-flex">
                            <span
                                className={`badge ${props.isDarkMode ? 'bg-warning' : 'bg-success'}  rounded-pill me-3 mt-1`}
                            >8</span>
                        <p className="mb-0 flex-grow-1">Serve immediately, garnished with
                            additional Parmesan cheese and freshly cracked black pepper.</p>
                    </div>
                </div>
            </div>
        </div>
        {/* Footer Actions */}
        <div className='card-footer p-3'>
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                <div className="d-flex gap-2">
                    <button className="btn btn-outline-primary btn-sm">
                        <i className="bi bi-printer me-1"></i>
                        Print
                    </button>
                    <button className="btn btn-outline-secondary btn-sm">
                        <i className="bi bi-share me-1"></i>
                        Share
                    </button>
                </div>
                <div className="d-flex gap-2">
                    <button className="btn btn-success">
                        <i className="bi bi-bookmark-plus me-1"></i>
                        Save Recipe
                    </button>
                    <button className="btn btn-primary">
                        <i className="bi bi-arrow-clockwise me-1"></i>
                        Generate Another
                    </button>
                </div>
            </div>
        </div>
    </section>);
}
export default ClaudeRecipe;