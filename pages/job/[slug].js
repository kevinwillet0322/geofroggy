import React, { useEffect } from "react";
import JobDetail from "@/components/job/detail";
import { useDispatch, useSelector } from "react-redux";
import { fetchJobDetailRequest } from "@/actions/job";
import { useRouter } from "next/router";
import { fetchJobResultsRequest } from '@/actions/job'
export default function Home() {
  const router = useRouter();
  const job = useSelector((state) => state.job.job);
  const jobs = useSelector(state => state.job.jobs)
  const dispatch = useDispatch();

  const { slug } = router.query;

  useEffect(() => {
    dispatch(fetchJobDetailRequest(slug));
    dispatch(
      fetchJobResultsRequest(
      )
    )
  }, [dispatch]);

  return (
    <div className="mx-auto flex " style={{ backgroundColor: "#f3f5f7" }}>
      <JobDetail data={job} jobs={jobs} />
    </div>
  );
}
