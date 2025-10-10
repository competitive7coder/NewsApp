import React, { Component } from 'react'
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom'
import Navbar from './component/Navbar';
import News from './component/News';
import Home from "./component/Home";
import LoadingBar from "react-top-loading-bar";

export default class App extends Component {
  pageSize = 21; // Default page size for news articles
  state = {
    progress: 0,
  };
  setProgress  = (progress) => {
    this.setState({progress});
  };
  render() {
    return (
      <div>
     <Router>
         <Navbar />
         <LoadingBar
        color="#f11946"
        progress={this.state.progress} // Set initial progress to 0%
        // onLoaderFinished={() => this.setProgress (0)}
        height={3}
      />

         {/* <News this.setProgress ={this.setProgress }  pageSize={20} q={"meta"} category={"technology"} /> */}
         <Routes>
          <Route path="/home" element={<Home />} />
           {/* <Route path="/home" element={<News this.setProgress ={this.setProgress }  key={"home"} pageSize={this.pageSize}  category={"home"} />} /> */}
           <Route path="/business" element={<News setProgress ={this.setProgress }  key={"business"} pageSize={this.pageSize}  category={"business"} />} />
           <Route path="/entertainment" element={<News setProgress ={this.setProgress }  key={"entertainment"} pageSize={this.pageSize}  category={"entertainment"} />} />
           <Route path="/general" element={<News setProgress ={this.setProgress }  key={"general"} pageSize={this.pageSize}  category={"general"} />} />
           <Route path="/health" element={<News setProgress ={this.setProgress }  key={"health"} pageSize={this.pageSize}  category={"health"} />} />
           <Route path="/science" element={<News setProgress ={this.setProgress }  key={"science"} pageSize={this.pageSize}  category={"science"} />} />
           <Route path="/sports" element={<News setProgress ={this.setProgress }  key={"sports"} pageSize={this.pageSize}  category={"sports"} />} />
           <Route path="/technology" element={<News setProgress ={this.setProgress }  key={"technology"} pageSize={this.pageSize}  category={"technology"} />} />
         </Routes>
     </Router>
     </div>
  )}
}

// This is the main App component that renders the Navbar and News components.
// It serves as the entry point for the application, bringing together the navigation and news display functionalities.
// The Navbar component provides navigation links, while the News component displays news articles.
