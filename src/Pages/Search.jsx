import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

function Search() {

    let q= useLocation().search.split("=")[1];
    let[query, setQuery]= useState(q);
    let[result,setResult]=useState([]);

    

   

    async function FetchResult() {
        if(query){
            fetch(`https://dummyjson.com/recipes/search?q=${query}`).then((response)=>{
                return response.json();
            }).then((data)=>{
                setResult(data["recipes"])
            })
        }
        
    }

    useEffect(()=>{
        FetchResult()
    },[query])
    
  return (
    <div>
      <div className="uk-section uk-section-default uk-padding-remove-top">
        <div className="uk-container">
          <div data-uk-grid>
            
          </div>
          <div
            className="uk-child-width-1-2 uk-child-width-1-3@s uk-child-width-1-4@m uk-margin-medium-top"
            data-uk-grid
          >
            
            {
                        result.map((value,index)=>{
                            return(
                                <>
                                <div>
                    <div className="uk-card">
                      <div className="uk-card-media-top uk-inline uk-light">
                        <img
                          className="uk-border-rounded-medium"
                          src={value.image}
                          alt="Course Title"
                        />
                        <div className="uk-position-cover uk-card-overlay uk-border-rounded-medium" />
                        <div className="uk-position-xsmall uk-position-top-right">
                          <a
                            href="#"
                            className="uk-icon-button uk-like uk-position-z-index uk-position-relative"
                            data-uk-icon="heart"
                          />
                        </div>
                      </div>
                      <div>
                        <h3 className="uk-card-title uk-text-500 uk-margin-small-bottom uk-margin-top">
                          {value.name}
                        </h3>
                        <div
                          className="uk-text-xsmall uk-text-muted"
                          data-uk-grid
                        >
                          <div className="uk-width-auto uk-flex uk-flex-middle">
                            <span
                              className="uk-rating-filled"
                              data-uk-icon="icon: star; ratio: 0.7"
                            />
                            <span className="uk-margin-xsmall-left">{value.rating} | </span>
                            <span> Review Count : {value.reviewCount}</span>
                          </div>
                          <div className="uk-width-expand uk-text-right">
                            by {value.tags[0]}
                          </div>
                        </div>
                      </div>
                      <a href="recipe.html" className="uk-position-cover" />
                    </div>
                  </div>
                                </>
                            )
                        })
                    }
          
          </div>
          
        </div>
      </div>
    </div>
  );
}

export default Search;
