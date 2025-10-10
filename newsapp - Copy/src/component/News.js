import React, { Component } from "react";
import NewsItem from "./NewsItem";
import Spinner from "./Spinner";
import PropTypes from "prop-types";
import InfiniteScroll from "react-infinite-scroll-component";

export class News extends Component {
  static defaultProps = {
    pageSize: 21, // Default page size if not provided
    category: "science",
  };
  static propTypes = {
    pageSize: PropTypes.number,
    category: PropTypes.string,
  };
  capitalizeedFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };
  constructor(props) {
    super(props);

    this.state = {
      page: 1,
      loading: false, // Initialize loader to false
      // title: props.title,
      // desc: props.desc,
      // imageUrl: props.imageUrl || "https://via.placeholder.com/150",
      // articles: this.articles, // is use this then define articles above constructor which is commented
      articles: [], // Initialize articles as an empty array if does not use map() gets error
      totalResults: 0, // Initialize totalResults to 0
    };
    document.title = `${this.capitalizeedFirstLetter(
      this.props.category
    )} - NewsMate`; // Set the document title based on the category
  }

  async UpdateNews() {
    this.props.setProgress(10); // Set progress to 10% before fetching data
    this.setState({ loading: true });
    const url = `https://newsapi.org/v2/top-headlines??country=in&category=${this.props.category}&apiKey=698b89537e5f47e5885bf20ce419cad4&page=${this.state.page}&pageSize=${this.props.pageSize}`;

    try {
      let data = await fetch(url);
          this.props.setProgress(40);

      let parsedData = await data.json();
      this.props.setProgress(70);

      this.setState({
        articles: parsedData.articles,
        totalResults: parsedData.totalResults,
        loading: false,
      });
       
    } catch (error) {
      console.error("Error fetching articles:", error);
      this.setState({ loading: false, articles: [] });
    }
    this.props.setProgress(100);
  }

  async componentDidMount() {
    // This method is called after the component is mounted.
    // Here we can fetch data or perform any setup needed for the component.
    // For now, we are using a static list of articles.
    // In a real application, you might fetch this data from an API.
    // let url = `https://newsapi.org/v2/top-headlines??country=in&category=${this.props.category}&apiKey=698b89537e5f47e5885bf20ce419cad4&page=1&pageSize=${this.props.pageSize}`;
    // try {
    //   let data = await fetch(url);
    //   let parsedData = await data.json();
    //   this.setState({
    //     articles: parsedData.articles,
    //     totalResults: parsedData.totalResults,
    //     loading: false,
    //   });
    // } catch (error) {
    //   console.error("Error fetching articles:", error);
    //   this.setState({ loading: false, articles: [] });
    // }
    this.UpdateNews(); // Call the UpdateNews method to fetch articles
  }

  // handlePreviousClick = async () => {
  //   // let url = `https://newsapi.org/v2/top-headlines??country=in&category=${this.props.category}&apiKey=698b89537e5f47e5885bf20ce419cad4&page=${
  //   //   this.state.page - 1
  //   // }&pageSize=${ this.props.pageSize }` ;
  //   // this.setState({ loading: true });
  //   // let data = await fetch(url);
  //   // let parsedData = await data.json();
  //   // this.setState({
  //   //   page: this.state.page - 1, // Decrement the page number to load previous articles
  //   //   articles: parsedData.articles || [], // Ensure articles is an array, even if no articles are returned
  //   //   loading: false
  //   // });
  //   this.setState(
  //     { page: this.state.page - 1 },
  //     () => this.UpdateNews() // Callback after state is updated
  //   );
  // };

  // handleLoadMoreClick = async () => {
  //   // if (!(this.state.page + 1 > Math.ceil(this.state.totalResults / this.props.pageSize))){
  //   //   // If the next page exceeds the total results, do not fetch more articles
  //   //  let url = `https://newsapi.org/v2/top-headlines??country=in&category=${this.props.category}&apiKey=698b89537e5f47e5885bf20ce419cad4&page=${
  //   //    this.state.page + 1
  //   //  }&pageSize=${this.props.pageSize}`;
  //   //  this.setState({ loading: true }); // Set loading to true before fetching data
  //   //  let data = await fetch(url);
  //   //  let parsedData = await data.json();
  //   //  this.setState({
  //   //     page: this.state.page + 1, // Increment the page number to load more articles
  //   //    loading: false, // Set loading to false after fetching data
  //   //    articles: parsedData.articles,
  //   //  });

  //   this.setState(
  //     {
  //       page: this.state.page + 1,
  //     },
  //     () => this.UpdateNews()
  //   ); // Call the UpdateNews method to fetch previous articles
  // };

  fetchMoreData = async () => {
    this.setState({page: this.state.page + 1});
    this.setState({ loading: true });
    const url = `https://newsapi.org/v2/top-headlines??country=in&category=${this.props.category}&apiKey=698b89537e5f47e5885bf20ce419cad4&page=${this.state.page}&pageSize=${this.props.pageSize}`;

    try {
      let data = await fetch(url);
      let parsedData = await data.json();
      this.setState({
        articles: this.state.articles.concat(parsedData.articles), // Concatenate new articles to existing ones
        totalResults: parsedData.totalResults,
        // loading: false,
      });
    } catch (error) {
      console.error("Error fetching articles:", error);
      this.setState({ loading: false, articles: [] });
    }
    
    
  };

  render() {
    return (
      <div className="container my-3 ">
        <h2 className="text-center">
          Top News Headlines On-
          {this.capitalizeedFirstLetter(this.props.category)}
        </h2>
        {/* {this.state.loading && <Spinner />} */}
        {/* This syntax means that  Show the spinner while loading articles. If loading is true, show the Spinner component */}
        <InfiniteScroll
          dataLength={this.state.articles.length}
          next={this.fetchMoreData}
          hasMore={this.state.articles.length !== this.state.totalResults}
          loader={<Spinner />}
        >

        <div className="container">

        
          <div className="row my-4">
            {/* !this.state.loading && */}
            {Array.isArray(this.state.articles) &&
              this.state.articles.map((element) => (
                <div className="col-md-4" key={element.url}>
                  <NewsItem
                    title={element.title ? element.title.slice(0, 45) : ""}
                    desc={
                      element.description
                        ? element.description.slice(0, 95)
                        : ""
                    }
                    imageUrl={element.urlToImage}
                    newsUrl={element.url}
                    author={element.author ? element.author : "Unknown"}
                    publishedAt={
                      element.publishedAt ? element.publishedAt : "Unknown Date"
                    }
                    source={
                      element.source.name
                        ? element.source.name
                        : "Unknown Source"
                    }
                  />
                </div>
              ))}
          </div>
          </div>
        </InfiniteScroll>
        {/* <div className="container d-flex justify-content-between ">
          <button
            disabled={this.state.page <= 1}
            type="button"
            className="btn btn-dark mx-2"
            onClick={this.handlePreviousClick}
          >
            &larr; Previous
          </button>
          <button
            disabled={
              this.state.page + 1 >
              Math.ceil(this.state.totalResults / this.props.pageSize)
            }
            type="button"
            className="btn btn-dark"
            onClick={this.handleLoadMoreClick}
          >
            {" "}
            Load More &rarr;
          </button>
        </div> */}
      </div>
    );
  }
}

export default News;
