

export const GET_ALL_COLLECTIONS = `
query GetAllCollections {
  collections(first: 18) {
    edges {
      node {
        id
        title
        handle
        categoryTag: metafield(namespace: "custom", key: "categoryTag") {
          value
        }
        groupType: metafield(namespace: "custom", key: "groupType") {
          value
        }
      }
    }
  }
}

`;

export const GET_ALL_PRODUCTS = `query GetAllProducts {
  products(first: 100) {
    edges {
      node {
        id
        title
        handle
        images(first: 2) {
          edges {
            node {
              url(transform: { maxWidth: 400, maxHeight: 400 })
              altText
            }
          }
        }

        priceRange {
          minVariantPrice {
            amount
         
          }
        }

          variants(first: 10) {
              edges {
                node {
                  id
                  title
                  
                  price {
                    amount
                    currencyCode
                  }

                  compareAtPrice {
                    amount
                    currencyCode
                  }

                  availableForSale
                }
              }
            }


        metafields(
          identifiers: [
            { namespace: "custom", key: "rating" }
          ]
        ) {
          key
          value
        }
      }
    }
  }
}`;

export const GET_PRODUCT = `query GetProductByHandle($handle: String!) {
  product(handle: $handle) {
    id
    title
    description
    descriptionHtml
    vendor
    productType
    tags
   
    featuredImage {
     url(transform: { maxWidth: 400, maxHeight: 400 })
      altText
  
    }
    
 
    images(first: 5) {
      edges {
        node {
       url(transform: { maxWidth: 400, maxHeight: 400 })
          altText
         
        }
      }
    }
    
   
    priceRange {
      minVariantPrice {
        amount
        
      }
     
    }

      variants(first: 10) {
              edges {
                node {
                  id
                  title
                  
                  price {
                    amount
                    currencyCode
                  }

                  compareAtPrice {
                    amount
                    currencyCode
                  }

                  availableForSale
                }
              }
            }

    
  
    metafields(identifiers: [
      {namespace: "custom", key: "skintype"},
      {namespace: "custom", key: "finish"},
      {namespace: "custom", key: "coverage"},
      {namespace: "custom", key: "benefits"},
      {namespace: "custom", key: "ingredients"},
      {namespace: "custom", key: "howtouse"},
      {namespace: "custom", key: "size"},
      {namespace: "custom", key: "rating"},
      {namespace: "custom", key: "crueltyfree"},
      {namespace: "custom", key: "vegan"},
      {namespace:"custom", key:"gallery"},
       {namespace:"custom", key:"ingredientdetail"},
        {namespace:"custom", key:"productfaqs"}
    ]) {
      key
      value
      references(first:15){
        edges{
          node{
            ...on MediaImage{
              image{
                 url(transform: { maxWidth: 1000, maxHeight: 1000 })
                altText
              }
            }
          }
        }
      }
    }
  }
}
`;

export const GET_ALL_FAVORITES = `query GetAllFavorites {
  collection(handle: "all-favorites") {
    id
    title
    handle
    products(first: 100) {
      edges {
        node {
          id
          title
          handle
         
          
          priceRange {
            minVariantPrice {
              amount
              
            }
          }

          images(first: 2) {
            edges {
              node {
                url(transform: { maxWidth: 400, maxHeight: 400 })
                altText
              }
            }
          }

            variants(first: 10) {
              edges {
                node {
                  id
                  title
                  
                  price {
                    amount
                    currencyCode
                  }

                  compareAtPrice {
                    amount
                    currencyCode
                  }

                  availableForSale
                }
              }
            }


          metafields(
            identifiers: [
              { namespace: "custom", key: "rating" }
            ]
          ) {
            key
            value
          }
        }
      }
    }
  }
}`;

export const GET_ALL_NEW_ARRIVAL = `query GetAllNewArrivals {
    collection(handle: "new-arrivals") {
      id
      title
      handle
      products(first: 100) {
        edges {
          node {
            id
            title
            handle
          
            
            priceRange {
              minVariantPrice {
                amount
               
              }
            }
  
            images(first: 2) {
              edges {
                node {
                  url(transform: { maxWidth: 400, maxHeight: 400 })
                  altText
                }
              }
            }

              variants(first: 10) {
              edges {
                node {
                  id
                  title
                  
                  price {
                    amount
                    currencyCode
                  }

                  compareAtPrice {
                    amount
                    currencyCode
                  }

                  availableForSale
                }
              }
            }

  
            metafields(
              identifiers: [
                { namespace: "custom", key: "rating" }
              ]
            ) {
              key
              value
            }
          }
        }
      }
    }
  }`;

export const GET_ALL_BESTSELLER = `query GetAllBestseller {
      collection(handle: "bestseller") {
        id
        title
        handle
        products(first: 100) {
          edges {
            node {
              id
              title
              handle
              
              
              priceRange {
                minVariantPrice {
                  amount
                
                }
              }
    
              images(first: 2) {
                edges {
                  node {
                    url(transform: { maxWidth: 400, maxHeight: 400 })
                    altText
                  }
                }
              }

                variants(first: 10) {
              edges {
                node {
                  id
                  title
                  
                  price {
                    amount
                    currencyCode
                  }

                  compareAtPrice {
                    amount
                    currencyCode
                  }

                  availableForSale
                }
              }
            }

    
              metafields(
                identifiers: [
                  { namespace: "custom", key: "rating" }
                ]
              ) {
                key
                value
              }
            }
          }
        }
      }
    }`;

export const GET_SKINCARE_PRODUCTS = `  
  query GetSkinCareProducts{
    products(first:100, query: "tag:skincare"){
      edges{
        node{
          id
          title
        
          handle
          images(first:2){
            edges{
              node{
                url(transform:{maxWidth:400, maxHeight:400})
                altText
              }
            }
          }

            variants(first: 10) {
              edges {
                node {
                  id
                  title
                  
                  price {
                    amount
                    currencyCode
                  }

                  compareAtPrice {
                    amount
                    currencyCode
                  }

                  availableForSale
                }
              }
            }

          priceRange{
            minVariantPrice{
              amount
            
            }
          }
         
          metafields(identifiers:[ {namespace: "custom", key: "rating"},]){
            key
            value
          }
        }
      }
    }
  }
`;

export const GET_MAKEUP_PRODUCTS = `  
  query GetSkinCareProducts{
    products(first:100, query: "tag:makeup"){
      edges{
        node{
          id
          title
         
     
          handle
          images(first:2){
            edges{
              node{
                url(transform:{maxWidth:400, maxHeight:400})
                altText
              }
            }
          }

            variants(first: 10) {
              edges {
                node {
                  id
                  title
                  
                  price {
                    amount
                    currencyCode
                  }

                  compareAtPrice {
                    amount
                    currencyCode
                  }

                  availableForSale
                }
              }
            }

          priceRange{
            minVariantPrice{
              amount
              
            }
          }
        
          metafields(identifiers:[ {namespace: "custom", key: "rating"},]){
            key
            value
          }
        }
      }
    }
  }
`;

export const GET_MASKS_PRODUCTS = `  
  query GetMasksProducts{
    collection(handle: "masks"){
      title
      products(first:100){
        edges{
          node{
          id
            title
            handle
       
           
              images(first:2){
              edges{
              node{
               url(transform:{maxWidth:400, maxHeight:400})
              altText}}}

                variants(first: 10) {
              edges {
                node {
                  id
                  title
                  
                  price {
                    amount
                    currencyCode
                  }

                  compareAtPrice {
                    amount
                    currencyCode
                  }

                  availableForSale
                }
              }
            }

            priceRange{
              minVariantPrice{
                amount
                
              }
            }
            metafields(identifiers:[ {namespace: "custom", key: "rating"},]){
              key
              value
            }
          }
        }
      }
    }
  }
`;

export const GET_CLEANSERS_PRODUCTS = `  
  query GetMasksProducts{
    collection(handle: "cleansers"){
      title
      products(first:100){
        edges{
          node{
           id
            title
            handle
          
          
              images(first:2){
              edges{
              node{
               url(transform:{maxWidth:400, maxHeight:400})
              altText}}}

                variants(first: 10) {
              edges {
                node {
                  id
                  title
                  
                  price {
                    amount
                    currencyCode
                  }

                  compareAtPrice {
                    amount
                    currencyCode
                  }

                  availableForSale
                }
              }
            }

            priceRange{
              minVariantPrice{
                amount
                
              }
            }
            metafields(identifiers:[ {namespace: "custom", key: "rating"},]){
              key
              value
            }
          }
        }
      }
    }
  }
`;

export const GET_SERUMS_PRODUCTS = `  
  query GetMasksProducts{
    collection(handle: "serums"){
      title
      products(first:100){
        edges{
          node{
           id
            title
            handle
         
          
              images(first:2){
              edges{
              node{
               url(transform:{maxWidth:400, maxHeight:400})
              altText}}}

                variants(first: 10) {
              edges {
                node {
                  id
                  title
                  
                  price {
                    amount
                    currencyCode
                  }

                  compareAtPrice {
                    amount
                    currencyCode
                  }

                  availableForSale
                }
              }
            }

            priceRange{
              minVariantPrice{
                amount
               
              }
            }
            metafields(identifiers:[ {namespace: "custom", key: "rating"},]){
              key
              value
            }
          }
        }
      }
    }
  }
`;

export const GET_MOISTURIZERS_PRODUCTS = `  
  query GetMasksProducts{
    collection(handle: "moisturizers"){
      title
      products(first:100){
        edges{
          node{
           id
            title
            handle
        
         
              images(first:2){
              edges{
              node{
               url(transform:{maxWidth:400, maxHeight:400})
              altText}}}

                variants(first: 10) {
              edges {
                node {
                  id
                  title
                  
                  price {
                    amount
                    currencyCode
                  }

                  compareAtPrice {
                    amount
                    currencyCode
                  }

                  availableForSale
                }
              }
            }

            priceRange{
              minVariantPrice{
                amount
               
              }
            }
            metafields(identifiers:[ {namespace: "custom", key: "rating"},]){
              key
              value
            }
          }
        }
      }
    }
  }
`;

export const GET_TONERS_PRODUCTS = `  
  query GetMasksProducts{
    collection(handle: "toners"){
      title
      products(first:100){
        edges{
          node{
           id
            title
            handle
       
          
              images(first:2){
              edges{
              node{
               url(transform:{maxWidth:400, maxHeight:400})
              altText}}}

                variants(first: 10) {
              edges {
                node {
                  id
                  title
                  
                  price {
                    amount
                    currencyCode
                  }

                  compareAtPrice {
                    amount
                    currencyCode
                  }

                  availableForSale
                }
              }
            }

            priceRange{
              minVariantPrice{
                amount
               
              }
            }
            metafields(identifiers:[ {namespace: "custom", key: "rating"},]){
              key
              value
            }
          }
        }
      }
    }
  }
`;

export const GET_SKINCARE_BESTSELLERS_PRODUCTS = `  
  query GetMasksProducts{
    collection(handle: "skincare-bestsellers"){
      title
      products(first:100){
        edges{
          node{
           id
            title
            handle
         
          
              images(first:2){
              edges{
              node{
              url(transform:{maxWidth:400, maxHeight:400})
              altText}}}

                variants(first: 10) {
              edges {
                node {
                  id
                  title
                  
                  price {
                    amount
                    currencyCode
                  }

                  compareAtPrice {
                    amount
                    currencyCode
                  }

                  availableForSale
                }
              }
            }

            priceRange{
              minVariantPrice{
                amount
                
              }
            }
            metafields(identifiers:[ {namespace: "custom", key: "rating"},]){
              key
              value
            }
          }
        }
      }
    }
  }
`;

export const GET_SKINCARE_FAVORITES_PRODUCTS = `  
  query GetMasksProducts{
    collection(handle: "skincare-favorites"){
      title
      products(first:100){
        edges{
          node{
           id
            title
            handle
         
        
              images(first:2){
              edges{
              node{
              url(transform:{maxWidth:400, maxHeight:400})
              altText}}}

                variants(first: 10) {
              edges {
                node {
                  id
                  title
                  
                  price {
                    amount
                    currencyCode
                  }

                  compareAtPrice {
                    amount
                    currencyCode
                  }

                  availableForSale
                }
              }
            }

            priceRange{
              minVariantPrice{
                amount
         
              }
            }
            metafields(identifiers:[ {namespace: "custom", key: "rating"},]){
              key
              value
            }
          }
        }
      }
    }
  }
`;

export const GET_SKINCARE_NEW_ARRIVALS_PRODUCTS = `  
  query GetMasksProducts{
    collection(handle: "skincare-new-arrivals"){
      title
      products(first:100){
        edges{
          node{
           id
            title
            handle
         
          
              images(first:2){
              edges{
              node{
               url(transform:{maxWidth:400, maxHeight:400})
              altText}}}

                variants(first: 10) {
              edges {
                node {
                  id
                  title
                  
                  price {
                    amount
                    currencyCode
                  }

                  compareAtPrice {
                    amount
                    currencyCode
                  }

                  availableForSale
                }
              }
            }

            priceRange{
              minVariantPrice{
                amount
               
              }
            }
            metafields(identifiers:[ {namespace: "custom", key: "rating"},]){
              key
              value
            }
          }
        }
      }
    }
  }
`;

export const GET_LIPSTICKS_PRODUCTS = `  
  query GetMasksProducts{
    collection(handle: "lipsticks"){
      title
      products(first:100){
        edges{
          node{
           id
            title
            handle
          
         
              images(first:2){
              edges{
              node{
              url(transform:{maxWidth:400, maxHeight:400})
              altText}}}

                variants(first: 10) {
              edges {
                node {
                  id
                  title
                  
                  price {
                    amount
                    currencyCode
                  }

                  compareAtPrice {
                    amount
                    currencyCode
                  }

                  availableForSale
                }
              }
            }

            priceRange{
              minVariantPrice{
                amount
              
              }
            }
            metafields(identifiers:[ {namespace: "custom", key: "rating"},]){
              key
              value
            }
          }
        }
      }
    }
  }
`;
export const GET_HIGHLIGHTERS_PRODUCTS = `  
  query GetMasksProducts{
    collection(handle: "highlighters"){
      title
      products(first:100){
        edges{
          node{
           id
            title
            handle
         
          
              images(first:2){
              edges{
              node{
            url(transform:{maxWidth:400, maxHeight:400})
              altText}}}

                variants(first: 10) {
              edges {
                node {
                  id
                  title
                  
                  price {
                    amount
                    currencyCode
                  }

                  compareAtPrice {
                    amount
                    currencyCode
                  }

                  availableForSale
                }
              }
            }

            priceRange{
              minVariantPrice{
                amount
             
              }
            }
            metafields(identifiers:[ {namespace: "custom", key: "rating"},]){
              key
              value
            }
          }
        }
      }
    }
  }
`;
export const GET_MASCARAS_PRODUCTS = `  
  query GetMasksProducts{
    collection(handle: "mascaras"){
      title
      products(first:100){
        edges{
          node{
           id
            title
            handle
          
          
              images(first:2){
              edges{
              node{
              url(transform:{maxWidth:400, maxHeight:400})
              altText}}}

                variants(first: 10) {
              edges {
                node {
                  id
                  title
                  
                  price {
                    amount
                    currencyCode
                  }

                  compareAtPrice {
                    amount
                    currencyCode
                  }

                  availableForSale
                }
              }
            }

            priceRange{
              minVariantPrice{
                amount
               
              }
            }
            metafields(identifiers:[ {namespace: "custom", key: "rating"},]){
              key
              value
            }
          }
        }
      }
    }
  }
`;

export const GET_MAKEUP_NEW_ARRIVALS_PRODUCTS = `  
  query GetMasksProducts{
    collection(handle: "makeup-new-arrivals"){
      title
      products(first:100){
        edges{
          node{
           id
            title
            handle
           
           
              images(first:2){
              edges{
              node{
             url(transform:{maxWidth:400, maxHeight:400})
              altText}}}

                variants(first: 10) {
              edges {
                node {
                  id
                  title
                  
                  price {
                    amount
                    currencyCode
                  }

                  compareAtPrice {
                    amount
                    currencyCode
                  }

                  availableForSale
                }
              }
            }

            priceRange{
              minVariantPrice{
                amount
           
              }
            }
            metafields(identifiers:[ {namespace: "custom", key: "rating"},]){
              key
              value
            }
          }
        }
      }
    }
  }
`;

export const GET_MAKEUP_BESTSELLERS_PRODUCTS = `  
  query GetMasksProducts{
    collection(handle: "makeup-bestsellers"){
      title
      products(first:100){
        edges{
          node{
           id
            title
            handle
          
              images(first:2){
              edges{
              node{
              url(transform:{maxWidth:400, maxHeight:400})
              altText}}}

                variants(first: 10) {
              edges {
                node {
                  id
                  title
                  
                  price {
                    amount
                    currencyCode
                  }

                  compareAtPrice {
                    amount
                    currencyCode
                  }

                  availableForSale
                }
              }
            }

            priceRange{
              minVariantPrice{
                amount
              
              }
            }
            metafields(identifiers:[ {namespace: "custom", key: "rating"},]){
              key
              value
            }
          }
        }
      }
    }
  }
`;

export const GET_MAKEUP_FAVORITES_PRODUCTS = `  
  query GetMasksProducts {
    collection(handle: "makeup-favorites") {
      title
      products(first: 100) {
        edges {
          node {
            id
            title
            handle

            images(first: 2) {
              edges {
                node {
                  url(transform: { maxWidth: 400, maxHeight: 400 })
                  altText
                }
              }
            }

            variants(first: 10) {
              edges {
                node {
                  id
                  title
                  
                  price {
                    amount
                    currencyCode
                  }

                  compareAtPrice {
                    amount
                    currencyCode
                  }

                  availableForSale
                }
              }
            }

            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }

            metafields(
              identifiers: [
                { namespace: "custom", key: "rating" }
              ]
            ) {
              key
              value
            }
          }
        }
      }
    }
  }
`;


export const GET_HOME_DATA = `query HomeData {
  page(handle: "home") {
    herovedios: metafield(namespace: "custom", key: "herovedios") {
      references(first: 10) {
        nodes {
          ... on Video {
            sources {
              url
            }
          }
        }
      }
    }
    herooverlay: metafield(namespace: "custom", key: "herooverlay") {
      value
    }
  }
}
`;

export const GET_FEATURED_COLLECTIONS = `query GET_FEATURED_COLLECTIONS {
  collections(first: 8) {
    edges {
      node {
        title
        handle
        image {
          url(transform:{maxWidth:1000, maxHeight:1000})
          altText
        }
      }
    }
  }
}`;

export const GET_FEATURED_VEDIOS = `
query GetFeaturedVideos { page(handle: "home") { featuredvedios: metafield(namespace: "custom", key: "featuredvedios") { references(first: 10) { nodes { ... on Video { sources { url } } } } } } }
`;

export const SEARCH_PRODUCT = `
query GetSearchProduct($searchItem: String!) {
  products(first: 100, query: $searchItem) {
    edges {
      node {
        id
        title
        handle
        description
        images(first: 2) {
          edges {
            node {
           url(transform:{maxWidth:400, maxHeight:400})
            }
          }
        }
        priceRange {
          minVariantPrice {
            amount
          }
        }
      }
    }
  }
}
`;
