import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import data from "../../data/Data.json";

export const useBlogLogic = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const activeCategory = searchParams.get("category") || "الكل";

  const [viewMode, setViewMode] = useState("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeCategory]);

  const getButtonStyles = (categoryName) => {
    const isActive = activeCategory === categoryName;
    return `px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer 
    ${
      isActive
        ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white border border-transparent"
        : "bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/30"
    }`;
  };

  const filteredPosts = data.posts.filter((post) => {
    const matchesCategory =
      activeCategory === "الكل" || post.category === activeCategory;

    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (cat) => {
    setCurrentPage(1);
    if (cat === "الكل") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const resetFilters = () => {
    setSearchQuery("");
    setCurrentPage(1);
    setSearchParams({});
  };

  return {
    activeCategory,
    viewMode,
    setViewMode,
    searchQuery,
    handleSearch,
    currentPosts,
    filteredPosts,
    currentPage,
    setCurrentPage,
    totalPages,
    paginate,
    handleCategoryChange,
    resetFilters,
    getButtonStyles,
  };
};
