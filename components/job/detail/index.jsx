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
      <div className="w-[30%] h-full overflow-auto flex flex-col bg-white rounded-lg p-4 lg:block hidden">
        {Object.values(jobs)
          .filter((ele, index) => index !== Object.keys(jobs).length - 1)
          .map(item => (
            <div className='flex flex-col gap-4 bg-white p-2 border-bg-[#F0F0F0] mb-4 border-2 rounded-lg flex flex-col'>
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
                  style={{ textTransform: 'none', backgroundColor: '#F3F3F3' }}
                >
                  <div className="text-black font-semibold">Detail</div>
                </Button>
                <Button
                  variant="contained"
                  className="text-xs border-2 border-bg-[#C7C7C7] sm:text-base py-2 lg:px-3  px-4 bg-[#F3F3F3] font-montserrat"
                  onClick={() => postJob("apply")}
                  style={{ textTransform: 'none', backgroundColor: '#F3F3F3' }}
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
          <div className="relative flex">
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
            <div className='absolute flex gap-4 bottom-2 justify-end pr-4 w-full'>
              <div className="p-4 bg-white rounded-full flex justify-center items-center">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 1.62651C11.3855 1.62651 11.7108 1.62651 12.6867 1.62651C13.5542 1.62651 13.988 1.84337 14.3133 1.95181C14.747 2.16868 15.0723 2.27711 15.3976 2.60241C15.7229 2.92771 15.9398 3.25301 16.0482 3.68675C16.1566 4.01205 16.2651 4.44578 16.3735 5.31325C16.3735 6.28916 16.3735 6.50602 16.3735 9C16.3735 11.494 16.3735 11.7108 16.3735 12.6867C16.3735 13.5542 16.1566 13.988 16.0482 14.3133C15.8313 14.747 15.7229 15.0723 15.3976 15.3976C15.0723 15.7229 14.747 15.9398 14.3133 16.0482C13.988 16.1566 13.5542 16.2651 12.6867 16.3735C11.7108 16.3735 11.494 16.3735 9 16.3735C6.50602 16.3735 6.28916 16.3735 5.31325 16.3735C4.44578 16.3735 4.01205 16.1566 3.68675 16.0482C3.25301 15.8313 2.92771 15.7229 2.60241 15.3976C2.27711 15.0723 2.06024 14.747 1.95181 14.3133C1.84337 13.988 1.73494 13.5542 1.62651 12.6867C1.62651 11.7108 1.62651 11.494 1.62651 9C1.62651 6.50602 1.62651 6.28916 1.62651 5.31325C1.62651 4.44578 1.84337 4.01205 1.95181 3.68675C2.16868 3.25301 2.27711 2.92771 2.60241 2.60241C2.92771 2.27711 3.25301 2.06024 3.68675 1.95181C4.01205 1.84337 4.44578 1.73494 5.31325 1.62651C6.28916 1.62651 6.61446 1.62651 9 1.62651ZM9 0C6.50602 0 6.28916 0 5.31325 0C4.33735 0 3.68675 0.216868 3.14458 0.433736C2.60241 0.650603 2.06024 0.975904 1.51807 1.51807C0.975904 2.06024 0.759037 2.49398 0.433736 3.14458C0.216868 3.68675 0.108434 4.33735 0 5.31325C0 6.28916 0 6.61446 0 9C0 11.494 0 11.7108 0 12.6867C0 13.6627 0.216868 14.3133 0.433736 14.8554C0.650603 15.3976 0.975904 15.9398 1.51807 16.4819C2.06024 17.0241 2.49398 17.241 3.14458 17.5663C3.68675 17.7831 4.33735 17.8916 5.31325 18C6.28916 18 6.61446 18 9 18C11.3855 18 11.7108 18 12.6867 18C13.6627 18 14.3133 17.7831 14.8554 17.5663C15.3976 17.3494 15.9398 17.0241 16.4819 16.4819C17.0241 15.9398 17.241 15.506 17.5663 14.8554C17.7831 14.3133 17.8916 13.6627 18 12.6867C18 11.7108 18 11.3855 18 9C18 6.61446 18 6.28916 18 5.31325C18 4.33735 17.7831 3.68675 17.5663 3.14458C17.3494 2.60241 17.0241 2.06024 16.4819 1.51807C15.9398 0.975904 15.506 0.759037 14.8554 0.433736C14.3133 0.216868 13.6627 0.108434 12.6867 0C11.7108 0 11.494 0 9 0Z" fill="#031700" />
                  <path d="M9 4.33735C6.39759 4.33735 4.33735 6.39759 4.33735 9C4.33735 11.6024 6.39759 13.6627 9 13.6627C11.6024 13.6627 13.6627 11.6024 13.6627 9C13.6627 6.39759 11.6024 4.33735 9 4.33735ZM9 12.0361C7.3735 12.0361 5.96386 10.7349 5.96386 9C5.96386 7.3735 7.26506 5.96386 9 5.96386C10.6265 5.96386 12.0361 7.26506 12.0361 9C12.0361 10.6265 10.6265 12.0361 9 12.0361Z" fill="#031700" />
                  <path d="M13.7711 5.31325C14.3699 5.31325 14.8554 4.82778 14.8554 4.22892C14.8554 3.63005 14.3699 3.14458 13.7711 3.14458C13.1722 3.14458 12.6867 3.63005 12.6867 4.22892C12.6867 4.82778 13.1722 5.31325 13.7711 5.31325Z" fill="#031700" />
                </svg>
              </div>
              <div className="p-4 bg-white rounded-full flex justify-center items-center">
                <svg width="20" height="12" viewBox="0 0 20 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M2.93775 0H0.750191C0.125032 0 0 0.297095 0 0.625516C0 1.21061 0.741188 4.11486 3.45388 7.95486C5.26134 10.5782 7.80898 12 10.1266 12C11.5179 12 11.69 11.6837 11.69 11.1411V9.1584C11.69 8.52682 11.822 8.40051 12.2621 8.40051C12.5872 8.40051 13.1423 8.56421 14.4417 9.82838C15.925 11.328 16.1691 12 17.0033 12H19.1919C19.817 12 20.1301 11.6837 19.9491 11.0602C19.752 10.4397 19.0438 9.53836 18.1036 8.47023C17.5935 7.86189 16.8293 7.20606 16.5972 6.87764C16.2721 6.45625 16.3652 6.26931 16.5972 5.8944C16.5972 5.8944 19.2629 2.10088 19.541 0.812463C19.681 0.344589 19.541 0 18.8788 0H16.6912C16.1351 0 15.878 0.297095 15.739 0.625516C15.739 0.625516 14.6267 3.36505 13.0503 5.14459C12.5402 5.65996 12.3081 5.82467 12.0301 5.82467C11.891 5.82467 11.69 5.65996 11.69 5.19208V0.812463C11.69 0.25061 11.5289 0 11.0648 0H7.62594C7.27885 0 7.0698 0.260716 7.0698 0.508295C7.0698 1.04084 7.858 1.16413 7.93902 2.66274V5.91764C7.93902 6.63208 7.81198 6.76143 7.53291 6.76143C6.79173 6.76143 4.98727 4.00876 3.917 0.859958C3.70694 0.247579 3.49689 0 2.93775 0Z" fill="#031700" />
                </svg>
              </div>
              <div className="p-4 bg-white rounded-full flex justify-center items-center">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 9C18 4.05 13.95 0 9 0C4.05 0 0 4.05 0 9C0 13.5 3.2625 17.2125 7.5375 17.8875V11.5875H5.2875V9H7.5375V6.975C7.5375 4.725 8.8875 3.4875 10.9125 3.4875C11.925 3.4875 12.9375 3.7125 12.9375 3.7125V5.9625H11.8125C10.6875 5.9625 10.35 6.6375 10.35 7.3125V9H12.825L12.375 11.5875H10.2375V18C14.7375 17.325 18 13.5 18 9Z" fill="#031700" />
                </svg>
              </div>
            </div>
            <div className='absolute bottom-0 translate-y-[50%] sm:left-4 lg:left-8 w-full'>
              {/* <Image
                src={user.avatar && user.avatar.src}
                alt='Light Logo'
                className='h-[72px] w-[72px] rounded-full'
                width={72}
                height={72}
              /> */}
              <div className="bg-[#C3F72E] h-[72px] w-[72px] rounded-full border-4 border-white shadow-lg">

              </div>
            </div>
          </div>
          <div className="flex px-4 mt-[36px]">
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
              style={{ textTransform: 'none', backgroundColor: '#C3F72E' }}
            >
              <div className="text-black font-semibold ">Apply Now</div>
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
