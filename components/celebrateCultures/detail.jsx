import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import CelebrateReadMoreButton from "../reusable/CelebrateReadMoreButton";
import { FiArrowLeftCircle, FiArrowRightCircle, FiArrowRight } from 'react-icons/fi'
import { postCommentRequest } from '@/actions/celebrateculture';
import { useDispatch } from 'react-redux';
import Input from '../reusable/AuthInput'
import TextArea from '../reusable/AuthTextArea'
import CheckBox from '../reusable/Checkbox';
import { useRouter } from 'next/router'

function CelebrateDetail({ data }) {
  const dispatch = useDispatch()
  const router = useRouter()
  const [comment, setComment] = useState({
    comment: null,
    cname: null,
    email: null,
    website: null
  });
  const [saveInfo, setSaveInfo] = useState(false); // State for the checkbox

  // const culture = useSelector((state) => state.cultures.culture);
  // const { slug } = router.query;

  // useEffect(() => {
  //   dispatch(fetchCelebrateCultureRequest(slug));
  // }, [dispatch]);
  useEffect(() => {
    const savedName = localStorage.getItem('commenterName');
    const savedEmail = localStorage.getItem('commenterEmail');
    const savedWebsite = localStorage.getItem('commenterWebsite');
    const savedSaveInfo = localStorage.getItem('saveUserInfo') === 'true';

    if (savedName || savedEmail || savedWebsite) {
      setComment({
        ...comment,
        cname: savedName || null,
        email: savedEmail || null,
        website: savedWebsite || null,
      });
      setSaveInfo(savedSaveInfo);
    }
  }, []);

  const submitComment = () => {
    // Save user details if the checkbox is checked
    if (saveInfo) {
      localStorage.setItem('commenterName', comment.cname);
      localStorage.setItem('commenterEmail', comment.email);
      localStorage.setItem('commenterWebsite', comment.website);
      localStorage.setItem('saveUserInfo', 'true');
    } else {
      // Clear saved details if the checkbox is unchecked
      localStorage.removeItem('commenterName');
      localStorage.removeItem('commenterEmail');
      localStorage.removeItem('commenterWebsite');
      localStorage.removeItem('saveUserInfo');
    }

    // Submit the comment
    dispatch(postCommentRequest({ comment: comment, slug: data.slug }));
  };

  const handleShare = () => {
    const shareData = {
      title: data.title, // Blog post title
      text: data.content.substring(0, 100) + '...', // Short description of the blog post
      url: window.location.href, // Current page URL
    };

    // Check if the Web Share API is supported
    if (navigator.share) {
      navigator.share(shareData)
        .then(() => console.log('Shared successfully'))
        .catch((error) => console.error('Error sharing:', error));
    } else {
      // Fallback for browsers that don't support the Web Share API
      const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareData.url)}`;
      const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareData.title)}&url=${encodeURIComponent(shareData.url)}`;
      const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareData.url)}`;

      // Open sharing options in new windows
      window.open(facebookUrl, '_blank');
      window.open(twitterUrl, '_blank');
      window.open(linkedinUrl, '_blank');
    }
  };

  const onChange = (value, key) => {
    setComment({ ...comment, [key]: value })
  }
  const onNavigatePrev = () => {
    if (data.previous_slug)
      router.push(data.previous_slug)
  }
  const onNavigateNext = () => {
    if (data.next_slug)
      router.push(data.next_slug)
  }
  return (
    <div className='w-full py-16'>
      <div className='px-8 sm:px-24 lg:px-48 2xl:px-64 flex flex-col gap-4 '>
        <div className='relative'>
          <Image
            src={data.photo}
            width={1920}  // Set a high width to ensure full-screen scaling
            height={1080} // Maintain aspect ratio
            className="w-full h-auto object-cover mb-2"
            priority={true}
            alt="Cultural Heritage Icon"
          />
          <div className='absolute bottom-2 sm:bottom-4 lg:bottom-8 -left-4 sm:-left-8 p-4 bg-no-repeat bg-contain bg-left'
            style={{
              backgroundImage: "url('/images/culture/photoby.png')",
              backgroundSize: "contain", // Ensures the image keeps its original size
              backgroundRepeat: "no-repeat",
              backgroundPosition: "left center",
              width: "auto",
              height: "auto",
              minWidth: "180px",  // Adjust based on actual image size
              minHeight: "30px",  // Adjust based on actual image size
            }}>
            <div className='flex gap-2 sm:gap-4 items-center'>
              <svg width="32" height="32" viewBox="0 0 32 32" className="sm:h-auto h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M30.6666 25.3333C30.6666 26.0406 30.3857 26.7189 29.8856 27.219C29.3855 27.719 28.7072 28 28 28H3.99998C3.29274 28 2.61446 27.719 2.11436 27.219C1.61426 26.7189 1.33331 26.0406 1.33331 25.3333V10.6667C1.33331 9.95942 1.61426 9.28115 2.11436 8.78105C2.61446 8.28095 3.29274 8 3.99998 8H9.33331L12 4H20L22.6666 8H28C28.7072 8 29.3855 8.28095 29.8856 8.78105C30.3857 9.28115 30.6666 9.95942 30.6666 10.6667V25.3333Z" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M16 22.6667C18.9455 22.6667 21.3334 20.2789 21.3334 17.3333C21.3334 14.3878 18.9455 12 16 12C13.0545 12 10.6667 14.3878 10.6667 17.3333C10.6667 20.2789 13.0545 22.6667 16 22.6667Z" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className='sm:text-base text-xs'>PHOTO BY</div>
              <div className='underline underline-offset-1 sm:text-base text-xs'>{data['photo-by']}</div>
            </div>
          </div>

        </div>

        <div className='px-4 flex flex-col gap-4'>
          <div className='flex gap-4'>
            <div className='flex gap-1'>
              <svg width="20" height="23" viewBox="0 0 20 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17 3.12134H3C1.89543 3.12134 1 4.01677 1 5.12134V19.1213C1 20.2259 1.89543 21.1213 3 21.1213H17C18.1046 21.1213 19 20.2259 19 19.1213V5.12134C19 4.01677 18.1046 3.12134 17 3.12134Z" stroke="#878787" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M14 1.12134V5.12134" stroke="#878787" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M6 1.12134V5.12134" stroke="#878787" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M1 9.12134H19" stroke="#878787" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <div>{data.date}</div>
            </div>
            <div className='flex gap-1'>
              <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 3.12134H3C2.46957 3.12134 1.96086 3.33205 1.58579 3.70712C1.21071 4.0822 1 4.5909 1 5.12134V19.1213C1 19.6518 1.21071 20.1605 1.58579 20.5356C1.96086 20.9106 2.46957 21.1213 3 21.1213H17C17.5304 21.1213 18.0391 20.9106 18.4142 20.5356C18.7893 20.1605 19 19.6518 19 19.1213V12.1213" stroke="#878787" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M17.5 1.62132C17.8978 1.2235 18.4374 1 19 1C19.5626 1 20.1022 1.2235 20.5 1.62132C20.8978 2.01915 21.1213 2.55871 21.1213 3.12132C21.1213 3.68393 20.8978 4.2235 20.5 4.62132L11 14.1213L7 15.1213L8 11.1213L17.5 1.62132Z" stroke="#878787" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <div>{data['posted-by']}</div>
            </div>
          </div>
          <div className='text-lg sm:text-2xl lg:text-4xl font-[1000]'>
            {data.title}
          </div>
          <div className='sm:text-base text-sm font-montserrat text-justify'>
            {data.content}
          </div>
          <div className='flex sm:flex-row flex-col sm:gap-0 gap-2 justify-between items-center'>
            <div>
              {/* <CelebrateReadMoreButton
                  title={"READ MORE"}
                  backgroundColor={"#A5F632"}
                  borderColor={"#A5F632"}
                  color1="black"
                  onClick={() => router.push(`/celebrate-culture/${item.slug}`)}
                /> */}
            </div>
            <div className='flex sm:gap-1 lg:gap-2'>
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="cursor-pointer lg:h-auto sm:h-10 h-8" onClick={() => {
                window.open(data.facebook)
              }}>
                <rect opacity="0.25" x="0.70632" y="0.70632" width="53.6803" height="53.6803" rx="26.8401" stroke="black" stroke-width="1.41264" />
                <path fill-rule="evenodd" clip-rule="evenodd" d="M24.7929 38.1413V27.5456H22.6023V23.8942H24.7929V21.7019C24.7929 18.723 26.0299 16.9517 29.5443 16.9517H32.4701V20.6035H30.6412C29.2732 20.6035 29.1827 21.1138 29.1827 22.0662L29.1777 23.8938H32.4908L32.1031 27.5452H29.1777V38.1413H24.7929Z" fill="black" />
              </svg>
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="cursor-pointer lg:h-auto sm:h-10 h-8" onClick={() => {
                window.open(data.linkedin)
              }}>
                <rect opacity="0.25" x="1.57619" y="0.70632" width="53.6803" height="53.6803" rx="26.8401" stroke="black" stroke-width="1.41264" />
                <path fill-rule="evenodd" clip-rule="evenodd" d="M23.4722 36.7286H19.2343V24.0149H23.4722V36.7286Z" fill="black" />
                <path fill-rule="evenodd" clip-rule="evenodd" d="M21.3406 21.1896H21.3165C20.0519 21.1896 19.2343 20.2474 19.2343 19.0699C19.2343 17.8675 20.0768 16.9517 21.3654 16.9517C22.6541 16.9517 23.4477 17.8675 23.4722 19.0699C23.4722 20.2474 22.6541 21.1896 21.3406 21.1896Z" fill="black" />
                <path fill-rule="evenodd" clip-rule="evenodd" d="M39.0111 36.7283H34.8467V30.0827C34.8467 28.4134 34.2441 27.2744 32.7365 27.2744C31.5859 27.2744 30.9006 28.0423 30.5997 28.7839C30.4896 29.0497 30.4625 29.4201 30.4625 29.7913V36.7286H26.2975C26.2975 36.7286 26.3524 25.4725 26.2975 24.3069H30.4625V26.0663C31.0153 25.2206 32.0052 24.0149 34.2163 24.0149C36.9567 24.0149 39.0112 25.7907 39.0112 29.6061L39.0111 36.7283Z" fill="black" />
              </svg>
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="cursor-pointer lg:h-auto sm:h-10 h-8" onClick={() => {
                window.open(data.twitter)
              }}>
                <rect opacity="0.25" x="1.44607" y="0.70632" width="53.6803" height="53.6803" rx="26.8401" stroke="black" stroke-width="1.41264" />
                <path fill-rule="evenodd" clip-rule="evenodd" d="M28.0209 23.9105L28.0607 24.5826L27.3973 24.5003C24.9823 24.1848 22.8725 23.115 21.0811 21.3181L20.2053 20.4265L19.9798 21.0849C19.5021 22.5526 19.8073 24.1025 20.8025 25.145C21.3332 25.7211 21.2138 25.8034 20.2982 25.4605C19.9798 25.3507 19.7011 25.2684 19.6746 25.3096C19.5817 25.4056 19.9002 26.6538 20.1523 27.1476C20.4973 27.8334 21.2005 28.5055 21.9702 28.9033L22.6203 29.2188L21.8507 29.2325C21.1077 29.2325 21.0811 29.2462 21.1607 29.5343C21.4261 30.4258 22.4744 31.3723 23.6421 31.7838L24.4648 32.0718L23.7482 32.5107C22.6867 33.1417 21.4394 33.4983 20.1921 33.5258C19.595 33.5395 19.104 33.5943 19.104 33.6355C19.104 33.7727 20.7228 34.5408 21.665 34.8425C24.4913 35.7341 27.8484 35.35 30.3696 33.8275C32.1609 32.7439 33.9523 30.5904 34.7882 28.5055C35.2394 27.3945 35.6905 25.3645 35.6905 24.3906C35.6905 23.7596 35.7303 23.6773 36.4734 22.9229C36.9113 22.484 37.3227 22.0039 37.4023 21.8668C37.535 21.6061 37.5217 21.6061 36.845 21.8393C35.7171 22.2508 35.5578 22.196 36.1152 21.5787C36.5265 21.1398 37.0175 20.3442 37.0175 20.111C37.0175 20.0699 36.8184 20.1385 36.5928 20.2619C36.354 20.3991 35.8232 20.6048 35.4252 20.7283L34.7086 20.9615L34.0584 20.5088C33.7002 20.2619 33.1959 19.9876 32.9305 19.9053C32.2538 19.7133 31.2188 19.7407 30.6084 19.9602C28.9498 20.5774 27.9015 22.1685 28.0209 23.9105Z" fill="black" />
              </svg>
              <CelebrateReadMoreButton
                title={"SHARE"}
                backgroundColor={"#000000"}
                borderColor={"#000000"}
                color1="white"
                onClick={handleShare}
              // onClick={() => router.push(`/celebrate-culture`)}
              />
            </div>
          </div>

        </div>
        <div className='flex justify-between my-6 sm:text-base text-xs'>
          <div className='flex items-center gap-1 sm:gap-3' onClick={onNavigatePrev}>
            <div className=''>
              <FiArrowLeftCircle color={"black"} size={40} className='cursor-pointer' />
            </div>

            <div>PREVIOUS POST</div>
          </div>
          <div className='flex items-center gap-1 sm:gap-3' onClick={onNavigateNext}>
            <div>NEXT POST</div>
            <FiArrowRightCircle color={"black"} size={40} className='cursor-pointer' />
          </div>
        </div>
        <div className='h-[1px] w-full bg-black'></div>
        <div>

        </div>
        <div>
          <div className='font-bold text-lg mb-4'>Leave a Comment</div>
          <div className='flex flex-col gap-2 lg:w-3/4'>
            <TextArea
              textColor="black"
              opacity={false}
              inputHeight={40}
              error={comment.comment === null}
              onChange={(e) => onChange(e, 'comment')}
              placeholder={'Write Your Comment Here...'}
            />
            <Input
              textColor="black"
              opacity={false}
              error={comment.cname === null}
              onChange={(e) => onChange(e.target.value, 'cname')}
              value={comment.cname || ''}
              placeholder={'Your Full Name'}
            />
            <Input
              textColor="black"
              opacity={false}
              error={comment.email === null}
              onChange={(e) => onChange(e.target.value, 'email')}
              value={comment.email || ''}
              placeholder={'E-mail Address'}
            />
            <Input
              textColor="black"
              opacity={false}
              error={null}
              onChange={(e) => onChange(e.target.value, 'website')}
              value={comment.website || ''}
              placeholder={'Website'}
            />
            <CheckBox
              color='black'
              label='Save my name, email, and website in this browser for the next time I comment'
              checked={saveInfo}
              onChange={(e) => setSaveInfo(e.target.checked)}
            />
            <div className='bg-[#255B84] w-fit rounded-tr-2xl rounded-bl-2xl text-white px-5 py-3 cursor-pointer' onClick={submitComment}>
              <div className='flex items-center gap-2'>
                <div className='font-bold text-lg'>SUBMIT</div>
                <FiArrowRight color={"white"} size={20} className='cursor-pointer' />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default CelebrateDetail
