"use client";
import React from "react";
import SingleReview from "./SingleReview";
import { useCommentsStore } from "@/store/comment/commentsStore";

const sortOptions = [
  { value: "newest", label: "Plus récents" },
  { value: "oldest", label: "Plus anciens" },
];

interface AllReviewsProps {
  propertyId: string;
}

const AllReviews: React.FC<AllReviewsProps> = ({ propertyId }) => {
  const { comments, sortBy, setSortBy } = useCommentsStore();

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
  };

  return (
    <div className="product_single_content mb50">
      <div className="mbp_pagination_comments">
        <div className="row">
          <div className="col-lg-12">
            <div className="total_review d-flex align-items-center justify-content-between mb20">
              <h6 className="fz17 mb15">
                <i className="fas fa-star fz12 pe-2" />
                {comments.length} commentaire{comments.length > 1 ? "s" : ""}
              </h6>
              <div className="page_control_shorting d-flex align-items-center justify-content-center justify-content-sm-end">
                <div className="pcs_dropdown mb15 d-flex align-items-center">
                  <span style={{ minWidth: "80px" }}>Trier par</span>
                  <select
                    className="form-select"
                    value={sortBy}
                    onChange={handleSortChange}
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          <SingleReview propertyId={propertyId} />
        </div>
      </div>
    </div>
  );
};

export default AllReviews;
