import React, { Component } from "react";

export class Home extends Component {
  render() {
    return (
      <div className="container-fluid bg-dark text-light d-flex flex-column justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
        <div className="text-center">
          <h1 className="display-4 mb-3">👋 Welcome to the <span className="text-info">Home Page</span></h1>
          <h2 className="h4 mb-4">World’s Most Interesting News</h2>
          <p className="lead">Stay updated with top headlines, curated by category and interest.</p>
        </div>
      </div>
    );
  }
}

export default Home;
