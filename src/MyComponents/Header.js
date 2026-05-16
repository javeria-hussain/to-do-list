import React from 'react'
import { propTypes } from 'react-bootstrap/esm/Image';
import PropTypes from 'prop-types'
import {
  Link
} from "react-router-dom";

// control f se change kar saktay aik jese sab words ko

// props aik js componenet hai jo hum parent se child ko pass kar rahay hein taa kei reuse kar sakein

export default function Header(props) {
  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            {props.title}
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">
                  About
                </Link>
              </li>
            </ul>
            {/* ye jo props.searchbar hai yeh if else ki condition hai kyun k humne app.js mein isko true false kiya hua */}
            { props.searchBar?<form className="d-flex" role="search">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
              <button className="btn btn-outline-success" type="submit">
                Search
              </button>
            </form>:""}
          </div>
        </div>
      </nav>
    </div>
  );
}
//title ab string h hoga number hoga to error throw karay ga
Header.propTypes = {
    title:propTypes.string,
    searchBar:PropTypes.bool
}

//default props  agar koi cheez nai ho gi to yeh show hoga
Header.defaultProps = {
  title:"Your title here",
  searchBar:true
}