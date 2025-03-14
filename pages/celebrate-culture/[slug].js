import React, { useEffect } from "react";
import CelebrateCultureDetail from "@/components/celebrateCultures/detail";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { fetchCelebrateCultureRequest, fetchCelebrateCommentsRequest } from "@/actions/celebrateculture";

export default function Home() {
  const router = useRouter();
  const culture = useSelector((state) => state.cultures.culture);
  const comments = useSelector((state) => state.cultures.comments);
  const dispatch = useDispatch();
  // const { slug } = router.query;

  useEffect(() => {
    if (router.isReady) {
      const { slug } = router.query;
      dispatch(fetchCelebrateCultureRequest(slug));
      dispatch(fetchCelebrateCommentsRequest(slug));
    }
  }, [router.isReady, router.query, dispatch]);

  return (
    <div className="mx-auto flex " style={{ backgroundColor: "#f3f5f7" }}>
      <CelebrateCultureDetail data={culture} comments={comments} />
    </div>
  );
}
