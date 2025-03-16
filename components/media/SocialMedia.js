const SocialMedia = ({ data, loading, compact = false }) => {
    if (!data && !loading) {
        return null;
    }

    const socialIcons = {
        'facebook': (
            <svg width="8" height="19" viewBox="0 0 8 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M6.135 3H8V0H6.135C5.03688 0.0013232 3.98411 0.438136 3.20763 1.21463C2.43114 1.99111 1.99432 3.04388 1.993 4.142V6H0V9H2V18.938H5V9H7.021L7.613 6H5V3.591C5.00233 3.43481 5.06548 3.28569 5.17603 3.17532C5.28658 3.06496 5.43581 3.00207 5.592 3H6.135Z" fill="black" />
            </svg>
        ),
        'twitter': (
            <svg width="16" height="14" viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.1624 0.5H14.3687L9.5499 6.00625L15.2187 13.5H10.7812L7.30303 8.95625L3.32803 13.5H1.11865L6.27178 7.60938L0.837402 0.5H5.3874L8.52803 4.65312L12.1624 0.5ZM11.3874 12.1812H12.6093L4.72178 1.75H3.40928L11.3874 12.1812Z" fill="black" />
            </svg>
        ),
        'instagram': (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14 1C16.76 1 19 3.24 19 6V14C19 16.76 16.76 19 14 19H6C3.24 19 1 16.76 1 14V6C1 3.24 3.24 1 6 1H10H14Z" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M10 6C12.21 6 14 7.79 14 10C14 12.21 12.21 14 10 14C7.79 14 6 12.21 6 10C6 7.79 7.79 6 10 6Z" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        ),
        'youtube': (
            <svg width="20" height="14" viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 10L13.19 7L8 4V10ZM19.56 2.17C19.69 2.64 19.78 3.27 19.84 4.07C19.91 4.87 19.94 5.56 19.94 6.16L20 7C20 9.19 19.84 10.8 19.56 11.83C19.31 12.73 18.73 13.31 17.83 13.56C17.36 13.69 16.5 13.78 15.18 13.84C13.88 13.91 12.69 13.94 11.59 13.94L10 14C5.81 14 3.2 13.84 2.17 13.56C1.27 13.31 0.69 12.73 0.44 11.83C0.31 11.36 0.22 10.73 0.16 9.93C0.0900001 9.13 0.0599999 8.44 0.0599999 7.84L0 7C0 4.81 0.16 3.2 0.44 2.17C0.69 1.27 1.27 0.69 2.17 0.44C2.64 0.31 3.5 0.22 4.82 0.16C6.12 0.0899998 7.31 0.0599999 8.41 0.0599999L10 0C14.19 0 16.8 0.16 17.83 0.44C18.73 0.69 19.31 1.27 19.56 2.17Z" fill="black" />
            </svg>
        ),
        'linkedin': (
            <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.75 0.875C2.18641 0.875 1.64591 1.09888 1.2474 1.4974C0.848883 1.89591 0.625 2.43641 0.625 3C0.625 3.56359 0.848883 4.10409 1.2474 4.5026C1.64591 4.90112 2.18641 5.125 2.75 5.125C3.31359 5.125 3.85409 4.90112 4.2526 4.5026C4.65112 4.10409 4.875 3.56359 4.875 3C4.875 2.43641 4.65112 1.89591 4.2526 1.4974C3.85409 1.09888 3.31359 0.875 2.75 0.875ZM0.75 6.875C0.716848 6.875 0.685054 6.88817 0.661612 6.91161C0.63817 6.93505 0.625 6.96685 0.625 7V20C0.625 20.069 0.681 20.125 0.75 20.125H4.75C4.78315 20.125 4.81495 20.1118 4.83839 20.0884C4.86183 20.0649 4.875 20.0332 4.875 20V7C4.875 6.96685 4.86183 6.93505 4.83839 6.91161C4.81495 6.88817 4.78315 6.875 4.75 6.875H0.75ZM7.25 6.875C7.21685 6.875 7.18505 6.88817 7.16161 6.91161C7.13817 6.93505 7.125 6.96685 7.125 7V20C7.125 20.069 7.181 20.125 7.25 20.125H11.25C11.2832 20.125 11.3149 20.1118 11.3384 20.0884C11.3618 20.0649 11.375 20.0332 11.375 20V13C11.375 12.5027 11.5725 12.0258 11.9242 11.6742C12.2758 11.3225 12.7527 11.125 13.25 11.125C13.7473 11.125 14.2242 11.3225 14.5758 11.6742C14.9275 12.0258 15.125 12.5027 15.125 13V20C15.125 20.069 15.181 20.125 15.25 20.125H19.25C19.2832 20.125 19.3149 20.1118 19.3384 20.0884C19.3618 20.0649 19.375 20.0332 19.375 20V11.38C19.375 8.953 17.265 7.055 14.85 7.274C14.1029 7.34254 13.371 7.52744 12.681 7.822L11.375 8.382V7C11.375 6.96685 11.3618 6.93505 11.3384 6.91161C11.3149 6.88817 11.2832 6.875 11.25 6.875H7.25Z" fill="black" />
            </svg>
        ),
        'pinterest': (
            <svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6.61693 13.227C6.09093 15.981 5.44993 18.621 3.54893 20C2.96293 15.838 4.40993 12.713 5.08293 9.395C3.93593 7.465 5.22093 3.583 7.63793 4.54C10.6129 5.716 5.06193 11.712 8.78793 12.462C12.6789 13.243 14.2669 5.712 11.8539 3.263C8.36893 -0.274999 1.70793 3.18 2.52793 8.245C2.72693 9.483 4.00593 9.858 3.03893 11.567C0.807934 11.073 0.141934 9.313 0.227934 6.967C0.365934 3.127 3.67693 0.440001 6.99893 0.0670007C11.1999 -0.403999 15.1429 1.61 15.6879 5.561C16.3009 10.022 13.7919 14.854 9.29893 14.506C8.08093 14.411 7.57093 13.807 6.61693 13.227Z" fill="black" />
            </svg>

        ),

    };

    return (
        <div className="flex flex-col gap-2 font-montserrat">
            <h2 className={`font-bold ${compact ? 'text-xl mb-4' : 'text-2xl mb-6'}`}>
                Subscribe & Followers
            </h2>
            <div className='h-2 w-full flex gap-2'>
                <div
                    className='h-2 w-[20%] sm:w-[15%] lg:w-[10%] bg-[#90C745] pl-2'
                    style={{
                        clipPath: 'polygon(0 0, 100% 0, 95% 100%, 0 100%)'
                    }}
                >
                </div>
                <div className='flex-1 flex flex-col justify-between'>
                    <div className='w-full flex flex-end pl-2'>
                        <div className='h-[1px] w-full bg-[#D9D9D9] justify-end'>
                        </div>
                    </div>
                    <div className='h-[1px] w-full bg-[#D9D9D9]'></div>
                </div>
            </div>
            {loading ? (
                // Loading skeleton
                <div className="space-y-4">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gray-200 animate-pulse rounded-full"></div>
                            <div className="flex-1">
                                <div className="h-4 bg-gray-200 animate-pulse rounded w-24"></div>
                                <div className="h-3 bg-gray-200 animate-pulse rounded w-16 mt-2"></div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (

                <div className="grid grid-cols-2 gap-2">
                    {
                        Object.keys(socialIcons).map((item) =>
                            <div className="flex justify-center items-center gap-1 py-4 bg-[#E8F1F1] rounded-lg cursor-pointer"
                                onClick={() => window.open(data[item])}>
                                <div>{socialIcons[item]}</div>
                                <div>{item}</div>
                            </div>)
                    }
                </div>
            )}
        </div>
    );
};

export default SocialMedia; 