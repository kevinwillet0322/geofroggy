import React, { useEffect, useState } from "react";
import detail_header from "../../../public/images/job/detail_header.png";
import detail_header_mobile from "../../../public/images/job/detail_header_mobile.png";
import Image from "next/image";
import { Button } from "@mui/material";
import RadioButtonUncheckedOutlinedIcon from "@mui/icons-material/RadioButtonUncheckedOutlined";
import { useRouter } from "next/router";
import { formatDate1 } from "@/helpers";
import { useDispatch, useSelector } from "react-redux";
import { postJobApplyorContactRequest } from "@/actions/job";
import backIcon from "../../../public/images/job/back.png";

function JobDetail({ data, jobs }) {
  const dispatch = useDispatch();
  const router = useRouter();

  const postJob = (type) => {
    dispatch(postJobApplyorContactRequest({ type: type, slug: data.slug }));
  };
  return (
    <div className="container-custom flex gap-4 relative w-full py-12 font-montserrat">
      <div className="w-[30%] h-full overflow-auto flex flex-col gap-4 bg-white rounded-lg p-4 lg:block hidden">
        {Object.values(jobs)
          .filter((ele, index) => index !== Object.keys(jobs).length - 1)
          .map(item => (
            <div className='flex flex-col gap-4 bg-white p-2 border-bg-[#F0F0F0] border-2 rounded-lg flex flex-col'>
              <div className='flex gap-4'>
                <div className='flex items-center min-w-[50px] min-h-[50px]'>
                  {
                    item.avatar !== undefined ? <Image
                      src={item.avatar}
                      className='w-[50px] h-[50px] rounded-lg'
                      width={50}
                      height={50}
                    /> : <div className="bg-[#F3F3F3] w-[50px] h-[50px] rounded-lg"></div>
                  }
                  {/* <Image
                    src={item.avatar}
                    className='w-[50px] h-[50px] rounded-lg'
                    width={50}
                    height={50}
                  /> */}
                </div>

                <div className='flex flex-col justify-between'>
                  <div className='text-sm xl:text-xl font-semibold cursor-pointer line-clamp-2'>
                    {item.job_title}
                  </div>
                  <div className='text-base text-[#727272] line-clamp-1'>
                    {item.job_location}
                  </div>
                </div>
              </div>
              <div className=" line-clamp-4 text-sm text-[#727272]">
                {item.meta_description[0]}
              </div>
              <div className='rounded-lg  flex flex-col gap-6'>
                <div className=''>
                  {item.tags.map(ele => (
                    <div className='bg-[#F9F9F9] rounded-lg  px-3 py-2 text-sm inline-flex mr-2 font-semibold'>
                      {ele}
                    </div>
                  ))}
                </div>
              </div>
              <div className='flex-1 flex justify-between items-center text-lg'>
                <div className="flex justify-end items-end h-fit">
                  <div className="font-semibold">{`$${item.job_salary}`}</div>
                  <div className="text-[#727272]">{`/month`}</div>
                </div>
              </div>
              <div className="flex justify-end items-center lg:gap-2 xl:gap-4 ">
                <Button
                  variant="contained"
                  className="text-xs border-2 border-bg-[#C7C7C7] text-sm lg:text-base py-2 lg:px-2 2xl:px-4 bg-[#F3F3F3] font-montserrat"
                  onClick={() => postJob("apply")}
                  style={{ textTransform: 'none' }}
                >
                  <div className="text-black font-semibold">Detail</div>
                </Button>
                <Button
                  variant="contained"
                  className="text-xs border-2 border-bg-[#C7C7C7] sm:text-base py-2 lg:px-3  px-4 bg-[#F3F3F3] font-montserrat"
                  onClick={() => postJob("apply")}
                  style={{ textTransform: 'none' }}
                >
                  <div className="text-black font-semibold">Apply Now</div>
                </Button>
                <div className="cursor-pointer">
                  <svg width="24" height="27" viewBox="0 0 24 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18.4268 0.164062H5.57342C2.73342 0.164062 0.426758 2.48406 0.426758 5.31073V24.0974C0.426758 26.4974 2.14676 27.5107 4.25342 26.3507L10.7601 22.7374C11.4534 22.3507 12.5734 22.3507 13.2534 22.7374L19.7601 26.3507C21.8668 27.5241 23.5868 26.5107 23.5868 24.0974V5.31073C23.5734 2.48406 21.2668 0.164062 18.4268 0.164062ZM16.0134 10.4974C14.7201 10.9641 13.3601 11.2041 12.0001 11.2041C10.6401 11.2041 9.28009 10.9641 7.98676 10.4974C7.46676 10.3107 7.20009 9.7374 7.38676 9.2174C7.58676 8.6974 8.16009 8.43073 8.68009 8.6174C10.8268 9.39073 13.1868 9.39073 15.3334 8.6174C15.8534 8.43073 16.4268 8.6974 16.6134 9.2174C16.8001 9.7374 16.5334 10.3107 16.0134 10.4974Z" fill="#031700" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
      </div>
      <div className="flex-1 flex flex-col gap-4 ">
        <div className="flex flex-col justify-between w-full p-4 sm:p-8 border-b border-[#DDD] relative bg-white rounded-lg gap-4">
          <div className="flex">
            <div className=" sm:block hidden">
              <Image
                src={detail_header}
                alt={"detail_header"}
                className="w-full rounded-lg"
                layout="responsive"
              />
            </div>
            <div className="block sm:hidden">
              <Image
                src={detail_header_mobile}
                alt={"detail_header_mobile"}
                className="w-full rounded-lg"
                layout="responsive"
              />
            </div>
          </div>
          <div className="flex px-4">
            <div className="md:w-2/3">
              <div className="flex sm:flex-row flex-col sm:gap-8">
                <div className="font-semibold text-lg lg:text-2xl 2xl:text-3xl">{data.job_title}</div>
                <div className="text-[#596258] text-sm lg:text-lg 2xl:text-xl flex items-end">{'Posted 3 Days ago'}</div>
              </div>
              <div className="text-lg sm:text-xl lg:text-2xl text-[#494949]">{data.job_location}</div>
            </div>
            <div className="flex-1 flex justify-end items-end h-fit">
              <div className="font-semibold text-2xl lg:text-4xl">{`$${data.job_salary}`}</div>
              <div className="">{`/month`}</div>
            </div>

          </div>
          <div className="flex justify-end items-center gap-4 ">
            <Button
              variant="contained"
              className="text-xs sm:text-base py-2 px-4 bg-[#C3F72E]"
              onClick={() => postJob("apply")}
              style={{ textTransform: 'none' }}
            >
              <div className="text-black font-semibold">Apply Now</div>
            </Button>

            <div className="cursor-pointer">
              <svg width="24" height="27" viewBox="0 0 24 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.4268 0.164062H5.57342C2.73342 0.164062 0.426758 2.48406 0.426758 5.31073V24.0974C0.426758 26.4974 2.14676 27.5107 4.25342 26.3507L10.7601 22.7374C11.4534 22.3507 12.5734 22.3507 13.2534 22.7374L19.7601 26.3507C21.8668 27.5241 23.5868 26.5107 23.5868 24.0974V5.31073C23.5734 2.48406 21.2668 0.164062 18.4268 0.164062ZM16.0134 10.4974C14.7201 10.9641 13.3601 11.2041 12.0001 11.2041C10.6401 11.2041 9.28009 10.9641 7.98676 10.4974C7.46676 10.3107 7.20009 9.7374 7.38676 9.2174C7.58676 8.6974 8.16009 8.43073 8.68009 8.6174C10.8268 9.39073 13.1868 9.39073 15.3334 8.6174C15.8534 8.43073 16.4268 8.6974 16.6134 9.2174C16.8001 9.7374 16.5334 10.3107 16.0134 10.4974Z" fill="#031700" />
              </svg>
            </div>
            <div className="cursor-pointer">
              <svg width="30" height="29" viewBox="0 0 30 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="30" height="29" fill="#E5E5E5" />
                <rect x="-1353" y="-585" width="1440" height="1749" rx="12" fill="#F9F9F9" />
                <rect x="-904.25" y="-392.25" width="959.5" height="451.5" rx="8.25" fill="white" stroke="#C7C7C7" stroke-width="0.5" />
                <path d="M14.9998 27.8307C22.3332 27.8307 28.3332 21.8307 28.3332 14.4974C28.3332 7.16406 22.3332 1.16406 14.9998 1.16406C7.6665 1.16406 1.6665 7.16406 1.6665 14.4974C1.6665 21.8307 7.6665 27.8307 14.9998 27.8307Z" stroke="#ADADAD" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M20.3288 14.5026H20.3408" stroke="#ADADAD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M14.9938 14.5026H15.0058" stroke="#ADADAD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M9.65934 14.5026H9.67132" stroke="#ADADAD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>


            </div>
          </div>

          <div className="absolute bottom-0 left-16 sm:left-20 md:left-24 lg:left-24 xl:left-32 2xl:left-36 w-32 h-[2px] bg-green-500"></div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 ">
          <div className="flex flex-col items-center bg-white rounded-lg py-4">
            <div>Experience</div>
            <div className="font-semibold">{data.job_experiences}</div>
          </div>
          <div className="flex flex-col items-center bg-white rounded-lg py-4">
            <div>Job Type</div>
            <div className="font-semibold">{data.job_type}</div>
          </div>
          <div className="flex flex-col items-center bg-white rounded-lg py-4">
            <div>Work Type</div>
            <div className="font-semibold">{data.job_experiences}</div>
          </div>
          <div className="flex flex-col items-center bg-white rounded-lg py-4">
            <div>Salary</div>
            <div className="font-semibold"> {`$${data.job_salary} USD`}</div>
          </div>
        </div>

        <div className="flex lg:flex-row flex-col gap-4 2xl:gap-8">
          <div className="p-4 sm:p-8 lg:w-2/3 bg-white rounded-lg flex flex-col gap-12">
            <div>
              <div className="font-semibold mb-4">Job Title</div>
              <div className="text-2xl text-custom-font-content">
                {data.job_title}
              </div>
            </div>
            <div>
              <div className="font-semibold mb-4">Job Description</div>
              <div className="text-custom-font-content">
                {data.job_description}
              </div>
            </div>
            <div>
              <div className="font-semibold mb-4">Responsibilities</div>
              {data.job_responsibilities !== undefined &&
                data.job_responsibilities.map((item, index) => (
                  <div className="mb-6 flex gap-2 text-custom-font-content" key={index}>
                    <div className="">
                      <RadioButtonUncheckedOutlinedIcon sx={{ fontSize: 10 }} />
                    </div>
                    <div>{item}</div>
                  </div>
                ))}
            </div>
          </div>
          <div className="p-4 sm:p-8 flex-1 bg-white rounded-lg flex flex-col gap-8 h-fit">
            <div className="font-semibold">Job Details</div>
            <div className="flex flex-col gap-6">
              <div>
                <div className="text-custom-font-third-content text-sm">
                  Job Creation Date
                </div>
                <div className="font-semibold text-custom-font-secondary-content">
                  {formatDate1(data.job_creation_date)}
                </div>
              </div>
              <div>
                <div className="text-custom-font-third-content text-sm">
                  Recruitment Period
                </div>
                <div className="font-semibold text-custom-font-secondary-content">
                  {data.job_recruitment_period}
                </div>
              </div>
              <div>
                <div className="text-custom-font-third-content text-sm">
                  Recruitment Quota
                </div>
                <div className="font-semibold text-custom-font-secondary-content">
                  {data.job_quota}
                </div>
              </div>
              <div>
                <div className="text-custom-font-third-content text-sm">
                  Location
                </div>
                <div className="font-semibold text-custom-font-secondary-content">
                  {data.job_location}
                </div>
              </div>
              <div>
                <div className="text-custom-font-third-content text-sm">
                  Hiring Manager
                </div>
                <div className="font-semibold text-custom-font-secondary-content">
                  {data.job_hiring_manager}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div >
  );
}

export default JobDetail;
