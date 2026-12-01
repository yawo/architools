Your aim is to write a javascript script that will run inside the browser to collect top github links shared by AI influencer.

## Inputs
- linkedin profile: {USER_PROFILE}
- corresponding activity: https://www.linkedin.com/in/{USER_PROFILE}/recent-activity/all/
- start by scrolling 5 times the page to the bottom to load more posts.
- get all post: posts = document.querySelectorAll('div[data-lazy-mount-id]');
- for each post in the posts list
  - click on "comments" using post.querySelector('button[aria-label="Comment"]');
  - click  5 times (if any) on "more comments" using post.querySelector('#arrows-diagonal-up-down-out-outline-small').parentElement;
  - now that you have many comments, go through the comments to extract github links:  githublinks = document.querySelectorAll('a[aria-label*="github.com"]').forEach( link => console.log(link.getAttribute('aria-label'))) 
- put the links into a csv file name after the profile.
