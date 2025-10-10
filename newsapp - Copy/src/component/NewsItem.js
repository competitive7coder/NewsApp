import React, { Component } from "react";

export class NewsItem extends Component {
  render() {
    let { title, desc, imageUrl, newsUrl, author, publishedAt, source } =
      this.props;
    return (
      <div>
        <div className="card" style={{ width: "25rem" }}>
          <img
            src={
              !imageUrl
                ? "https://tinypng.com/images/social/website.jpg"
                : imageUrl
            }
            className="card-img-top"
            alt="News"
          />
          <div className="card-body">
            <h5 className="card-title">
              {title} <span className="badge text-bg-secondary">{source}</span>
            </h5>
            <p className="card-text">{desc}</p>

            <p className="card-text">
              <small className="text-body-secondary">
                By <strong>{author}</strong> on{" "}
                <strong>
                  {publishedAt
                    ? new Date(publishedAt).toGMTString()
                    : "Unknown Date"}
                </strong>
              </small>
            </p>

            <a
              href={newsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-dark"
            >
              Read More
            </a>
          </div>
        </div>
      </div>
    );
  }
}

export default NewsItem;
