import React from 'react'

function Content() {
    return (
        <div className='container-custom my-16 flex sm:flex-row flex-col gap-16'>
            <div className='block sm:hidden'>
                <div className='text-3xl font-semibold mb-12'>Table of Contents</div>
                <div className='flex flex-col gap-4 text-lg text-black '>
                    <div className='flex'>
                        <div>1. </div>
                        <a className='underline cursor-pointer' href='#respect-others'>
                            Respect Others
                        </a>
                    </div>
                    <div className='flex'>
                        <div>2. </div>
                        <a className='underline cursor-pointer' href='#stay-on-topic'>
                            Stay On-Topic
                        </a>
                    </div>
                    <div className='flex'>
                        <div>3. </div>
                        <a className='underline cursor-pointer' href='#share-authentically'>
                            Share Authentically
                        </a>
                    </div>
                    <div className='flex'>
                        <div>4. </div>
                        <a className='underline cursor-pointer' href='#protect-privacy'>
                            Protect Privacy
                        </a>
                    </div>
                    <div className='flex'>
                        <div>5. </div>
                        <a className='underline cursor-pointer' href='#maintain-civility'>
                            Maintain Civility
                        </a>
                    </div>
                    <div className='flex'>
                        <div>6. </div>
                        <a className='underline cursor-pointer' href='#follow-the-law'>
                            Follow the Law
                        </a>
                    </div>
                    <div className='flex'>
                        <div>7. </div>
                        <a className='underline cursor-pointer' href='#report-concerns'>
                            Report Concerns
                        </a>
                    </div>
                    <div className='flex'>
                        <div>8. </div>
                        <a className='underline cursor-pointer' href='#language'>
                            Language
                        </a>
                    </div>
                    <div className='flex'>
                        <div>9. </div>
                        <a className='underline cursor-pointer' href='#moderation'>
                            Moderation
                        </a>
                    </div>
                    <div className='flex'>
                        <div>10. </div>
                        <a className='underline cursor-pointer' href='#consequences'>
                            Consequences
                        </a>
                    </div>
                </div>
            </div>
            <div className='sm:w-2/3'>
                <div className='text-4xl font-semibold mb-12'>
                    Welcome to Geofroggy, a platform by GeoffMedia! We're dedicated to fostering a respectful and engaging community.
                </div>
                <div className='flex flex-col gap-12'>
                    <div>
                        <div className='text-lg mb-8'>
                            Please adhere to the following guidelines to help us create a positive experience for everyone:
                        </div>
                    </div>
                    <div id='respect-others'>
                        <div className='text-3xl font-semibold mb-4'>1. Respect Others</div>
                        <div className='text-lg'>
                            <div className='mb-4'>
                                <span className='font-semibold'>Treat all community members with respect,</span> regardless of their opinions, cultures, or backgrounds.
                            </div>
                            <div>
                                <span className='font-semibold'>Refrain from using negative or harmful language,</span> hate speech, personal attacks, harassment, bullying, or threats.
                            </div>
                        </div>
                    </div>
                    <div id='stay-on-topic'>
                        <div className='text-3xl font-semibold mb-4'>2. Stay On-Topic</div>
                        <div className='text-lg'>
                            <div className='mb-4'>
                                <span className='font-semibold'>Ensure your contributions are relevant</span> to the discussion at hand.
                            </div>
                            <div>
                                <span className='font-semibold'>Avoid spamming, self-promotion,</span> and irrelevant content.
                            </div>
                        </div>
                    </div>
                    <div id='share-authentically'>
                        <div className='text-3xl font-semibold mb-4'>3. Share Authentically</div>
                        <div className='text-lg'>
                            <div className='mb-4'>
                                <span className='font-semibold'>Share your own experiences and perspectives.</span>
                            </div>
                            <div className='mb-4'>
                                <span className='font-semibold'>Avoid plagiarism and ensure all information</span> is accurate and truthful.
                            </div>
                            <div>
                                <span className='font-semibold'>Contribute high-quality content</span> that enriches the community.
                            </div>
                        </div>
                    </div>
                    <div id='protect-privacy'>
                        <div className='text-3xl font-semibold mb-4'>4. Protect Privacy</div>
                        <div className='text-lg'>
                            <div>
                                <span className='font-semibold'>Do not share personal information,</span> including names, addresses, or contact details of others without their consent.
                            </div>
                        </div>
                    </div>
                    <div id='maintain-civility'>
                        <div className='text-3xl font-semibold mb-4'>5. Maintain Civility</div>
                        <div className='text-lg'>
                            <div className='mb-4'>
                                <span className='font-semibold'>Engage in constructive discussions</span> and avoid inflammatory or divisive statements.
                            </div>
                            <div>
                                <span className='font-semibold'>Aim for productive conversations</span> and respectful disagreements.
                            </div>
                        </div>
                    </div>
                    <div id='follow-the-law'>
                        <div className='text-3xl font-semibold mb-4'>6. Follow the Law</div>
                        <div className='text-lg'>
                            <div className='mb-4'>
                                <span className='font-semibold'>Do not post illegal content,</span> including copyrighted material, or infringe on others' rights.
                            </div>
                            <div>
                                <span className='font-semibold'>Respect intellectual property rights</span> and provide proper attribution when sharing content.
                            </div>
                        </div>
                    </div>
                    <div id='report-concerns'>
                        <div className='text-3xl font-semibold mb-4'>7. Report Concerns</div>
                        <div className='text-lg'>
                            <div>
                                <span className='font-semibold'>If you encounter content that violates these guidelines,</span> report it to the Geofroggy moderation team.
                            </div>
                        </div>
                    </div>
                    <div id='language'>
                        <div className='text-3xl font-semibold mb-4'>8. Language</div>
                        <div className='text-lg'>
                            <div>
                                <span className='font-semibold'>All content should be in the primary language</span> of the community to ensure clear and effective communication.
                            </div>
                        </div>
                    </div>
                    <div id='moderation'>
                        <div className='text-3xl font-semibold mb-4'>9. Moderation</div>
                        <div className='text-lg'>
                            <div className='mb-4'>
                                <span className='font-semibold'>Our moderators are here to ensure a positive environment</span> and may issue warnings, temporary bans, or permanent removals for guideline violations.
                            </div>
                            <div>
                                <span className='font-semibold'>Moderation decisions are final</span> and aimed at maintaining community standards.
                            </div>
                        </div>
                    </div>
                    <div id='consequences'>
                        <div className='text-3xl font-semibold mb-4'>10. Consequences</div>
                        <div className='text-lg'>
                            <div>
                                <span className='font-semibold'>Violations of these guidelines may result in warnings,</span> temporary bans, or permanent removal from the community, depending on the severity of the breach.
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className='text-lg mb-4'>
                            By following these guidelines, you contribute to a thriving and welcoming community where everyone can share their experiences and perspectives comfortably.
                        </div>
                        <div className='text-lg'>
                            Thank you for being a part of geofroggy.com, brought to you by GeoffMedia!
                        </div>
                    </div>
                </div>
            </div>
            <div className='flex-1 hidden sm:block'>
                <div className='text-3xl font-semibold mb-12'>Table of Contents</div>
                <div className='flex flex-col gap-4 text-lg text-black '>
                    <div className='flex'>
                        <div>1. </div>
                        <a className='underline cursor-pointer' href='#respect-others'>
                            Respect Others
                        </a>
                    </div>
                    <div className='flex'>
                        <div>2. </div>
                        <a className='underline cursor-pointer' href='#stay-on-topic'>
                            Stay On-Topic
                        </a>
                    </div>
                    <div className='flex'>
                        <div>3. </div>
                        <a className='underline cursor-pointer' href='#share-authentically'>
                            Share Authentically
                        </a>
                    </div>
                    <div className='flex'>
                        <div>4. </div>
                        <a className='underline cursor-pointer' href='#protect-privacy'>
                            Protect Privacy
                        </a>
                    </div>
                    <div className='flex'>
                        <div>5. </div>
                        <a className='underline cursor-pointer' href='#maintain-civility'>
                            Maintain Civility
                        </a>
                    </div>
                    <div className='flex'>
                        <div>6. </div>
                        <a className='underline cursor-pointer' href='#follow-the-law'>
                            Follow the Law
                        </a>
                    </div>
                    <div className='flex'>
                        <div>7. </div>
                        <a className='underline cursor-pointer' href='#report-concerns'>
                            Report Concerns
                        </a>
                    </div>
                    <div className='flex'>
                        <div>8. </div>
                        <a className='underline cursor-pointer' href='#language'>
                            Language
                        </a>
                    </div>
                    <div className='flex'>
                        <div>9. </div>
                        <a className='underline cursor-pointer' href='#moderation'>
                            Moderation
                        </a>
                    </div>
                    <div className='flex'>
                        <div>10. </div>
                        <a className='underline cursor-pointer' href='#consequences'>
                            Consequences
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Content 