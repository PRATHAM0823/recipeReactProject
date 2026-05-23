import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  let[query, setQuery]= useState("");
  let navigate = useNavigate();

  function handleSearch(){
    navigate(`/search?q="${query}`);
  }
  return (
    <div>
      <nav className="uk-navbar-container uk-letter-spacing-small">
        <div className="uk-container">
          <div className="uk-position-z-index" data-uk-navbar>
            <div className="uk-navbar-left">
              <a className="uk-navbar-item uk-logo" href="index.html">
                Kocina
              </a>
              <ul className="uk-navbar-nav uk-visible@m uk-margin-large-left">
                <li className="uk-active">
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/recipe">Recipe</Link>
                </li>
                <li>
                  <Link to="/search">Search</Link>
                </li>
                <li>
                  <Link to="/contact">Contact</Link>
                </li>
              </ul>
            </div>
            <div className="uk-navbar-right">
              <div>
                <a className="uk-navbar-toggle" data-uk-search-icon href="#" />
                <div
                  className="uk-drop uk-background-default"
                  data-uk-drop="mode: click; pos: left-center; offset: 0"
                >
                  <form className="uk-search uk-search-navbar uk-width-1-1" onSubmit={handleSearch}>
                    <input
                      className="uk-search-input uk-text-demi-bold"
                      type="search"
                      placeholder="Search..."
                      name="q" onChange={(e)=>{setQuery(e.target.value)}}
                      autofocus
                    />
                  </form>
                </div>
              </div>
              <ul className="uk-navbar-nav uk-visible@m">
                <li>
                  <a href="sign-in.html">Sign In</a>
                </li>
              </ul>
              <div className="uk-navbar-item">
                <div>
                  <a
                    className="uk-button uk-button-primary"
                    href="sign-up.html"
                  >
                    Sign Up
                  </a>
                </div>
              </div>
              <a
                className="uk-navbar-toggle uk-hidden@m"
                href="#offcanvas"
                data-uk-toggle
              >
                <span data-uk-navbar-toggle-icon />
              </a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Header;
