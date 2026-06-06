const Footer = (props) => {
    const { author } = props
    const today = new Date();
    const currentYear = today.getFullYear();
    return(
        <footer>
            <span>REACT</span>
            <span>{currentYear}</span>
            <span>{author}</span>
        </footer>
    )
}

export { Footer }


/*

function MyComponent() {
  useEffect(() => {
    // 1. Add logic here to run on page load
    console.log("Page loaded successfully!");

    // 2. (Optional) Return a cleanup function
    return () => {
      console.log("Component unmounted / page changed");
    };
  }, []); // 👈 The empty array ensures this runs ONLY on load

  return <div>My Page Content</div>;
}
*/