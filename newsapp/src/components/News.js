import React, { useEffect,useState } from "react";
import Newsitem from "./Newsitem";
import Round from "./Round";
import propTypes from "prop-types";
import InfiniteScroll from "react-infinite-scroll-component";


const News =(props)=> {
  const [articles, setarticles] = useState([])
  const [loading, setloading] = useState(true)
  const [page, setpage] = useState(1)
  const [totalResults, settotalResults] = useState(0)

  const capitalizeFirstletter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };
  // constructor(props) {
  //   super(props);
  // }
  const updateNews=async()=> {
    props.setProgress(10);
    let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apikey=${props.apikey}&page=${page}&pagesize=${props.pagesize}`;

    
    setloading(true)
    let data = await fetch(url);
    props.setProgress(30);
    let parsedData = await data.json();
    props.setProgress(70);
    setarticles(parsedData.articles)
    settotalResults(parsedData.totalResults)
    setloading(parsedData.loading)
   
    props.setProgress(100);
  }
  useEffect(()=>{
    document.title = `${capitalizeFirstletter(props.category)}- NewsMonkey`;
    updateNews();
    //eslint-disable-next-line
  },[])

  // async componentDidMount() {
    // let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apikey=b99d3dd2d1c84caeb9b95cda1a95f0a3&page=1 &pagesize=${props.pagesize}`;

    // this.setState({loading:true});
    // let data = await fetch(url);
    // let parsedData = await data.json();
    // this.setState({articles:parsedData.articles,totalResults:parsedData.totalResults,loading:false})
    // this.updateNews();
  // }
  // const handlenextClick = async () => {
  //   //   if(!(this.state.page+1 > Math.ceil(this.state.totalResults/props.pagesize)))
  //   //   {
  //   //   let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apikey=b99d3dd2d1c84caeb9b95cda1a95f0a3&page=${this.state.page + 1 } &pagesize=${props.pagesize}`;

  //   //   this.setState({loading:true});
  //   //   let data = await fetch(url);
  //   //   let parsedData = await data.json();
  //   //   this.setState({
  //   //     page:this.state.page+1,
  //   //     articles:parsedData.articles,
  //   //     loading:false
  //   //   })
  //   // }
  //   // this.setState({ page: this.state.page + 1 });
  //   setpage(page+1)
  //   updateNews();
    
  // };
  // const handleprevClick = async () => {
  //   //   let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apikey=b99d3dd2d1c84caeb9b95cda1a95f0a3&page=${this.state.page - 1} &pagesize=${props.pagesize}`;

  //   //   this.setState({loading:true});
  //   //   let data = await fetch(url);
  //   //   let parsedData = await data.json();
  //   //   this.setState({
  //   //     page:this.state.page-1,
  //   //     articles:parsedData.articles,
  //   //     loading:false
  //   // })
  //   // this.setState({ page: this.state.page - 1 });
  //   setpage(page-1)
  //   updateNews();
  // };
  const fetchMoreData = async() => {
    
    let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apikey=${props.apikey}&page=${page+1}&pagesize=${props.pagesize}`;
    setpage(page+1)

    // this.setState({ loading: true });
    let data = await fetch(url);
    let parsedData = await data.json();
    setarticles(articles.concat(parsedData.articles))
    settotalResults(parsedData.totalResults)
  };
 
    return (
     <>
        <h2 className="text-center" style={{ margin: '35px 0px',marginTop:'90px'}}>
          NewsMonkey - Top {capitalizeFirstletter(props.category)}{" "}
          Headlines
        </h2>
         {loading && <Round/>} 
        <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={articles.length !== totalResults}
          loader={<Round />}

          
          
        >
          <div className="container">
          <div className="row">
            {articles.map((element) => {
              return (
                <div className="col-md-4" key={element.url}>
                  <Newsitem
                    title={
                      element.title === null ? " " : element.title.slice(0, 45)
                    }
                    description={
                      element.description === null
                        ? " "
                        : element.description.slice(0, 88)
                    }
                    imageUrl={element.urlToImage}
                    newsUrl={element.url}
                    author={element.author}
                    date={element.publishedAt}
                    source={element.source.name}
                  />
                </div>
              );
            })}
          </div>
          </div>
        </InfiniteScroll>
      </>
    );
  
}
News.defaultProps = {
  country: "us",
  pagesize: 8,
  category: "general",
};
News.propTypes = {
  country: propTypes.string,
  pagesize: propTypes.number,
  category: propTypes.string,
};

export default News;
