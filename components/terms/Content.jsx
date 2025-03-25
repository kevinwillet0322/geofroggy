import React from 'react'

function Content() {
    return (
        <div className='container-custom my-16 flex sm:flex-row flex-col gap-16'>
            <div className='block sm:hidden'>
                <div className='text-3xl font-semibold mb-12'>Table of Contents</div>
                <div className='flex flex-col gap-4 text-lg text-black '>
                    <div className='flex'>
                        <div>1. </div>
                        <a className='underline cursor-pointer' href='#intellectual-property'>
                            Intellectual Property
                        </a>
                    </div>
                    <div className='flex'>
                        <div>2. </div>
                        <a className='underline cursor-pointer' href='#user-conduct'>
                            User Conduct
                        </a>
                    </div>
                    <div className='flex'>
                        <div>3. </div>
                        <a className='underline cursor-pointer' href='#liability-disclaimer'>
                            Liability Disclaimer
                        </a>
                    </div>
                    <div className='flex'>
                        <div>4. </div>
                        <a className='underline cursor-pointer' href='#changes-to-terms'>
                            Changes to These Terms
                        </a>
                    </div>
                    <div className='flex'>
                        <div>5. </div>
                        <a className='underline cursor-pointer' href='#governing-law'>
                            Governing Law and Dispute Resolution
                        </a>
                    </div>
                    <div className='flex'>
                        <div>6. </div>
                        <a className='underline cursor-pointer' href='#termination'>
                            Termination
                        </a>
                    </div>
                </div>
            </div>
            <div className='sm:w-2/3'>
                <div className='text-4xl font-semibold mb-12'>
                    Welcome to Geofroggy, Our Window, Your World. Please read these Terms of Use carefully before using our site.
                </div>
                <div className='flex flex-col gap-12'>
                    <div>
                        <div className='text-lg mb-8'>
                            By accessing or using Geofroggy is under construction, you agree to be bound by these terms. If you do not agree to these terms, please do not use our site.
                        </div>
                    </div>
                    <div id='intellectual-property'>
                        <div className='text-3xl font-semibold mb-4'>1. Intellectual Property</div>
                        <div className='text-lg'>
                            <div className='mb-4'>
                                <span className='font-semibold'>Ownership:</span> The content of our site, including text, graphics, logos, images, videos, and software, is the property of Geofroggy, Our Window, Your World, or its content suppliers and is protected by international copyright and intellectual property laws.
                            </div>
                            <div>
                                <span className='font-semibold'>Usage:</span> You may not use, reproduce, or distribute any content from our site without our express written consent. User-generated content remains the property of the user. By posting content on our site, you grant us a non-exclusive, royalty-free, worldwide license to use, display, and distribute such content.
                            </div>
                        </div>
                    </div>
                    <div id='user-conduct'>
                        <div className='text-3xl font-semibold mb-4'>2. User Conduct</div>
                        <div className='text-lg'>
                            <div className='mb-4'>
                                <span className='font-semibold'>Prohibited Uses:</span> You agree not to use our site for any unlawful, harmful, or malicious activities. This includes, but is not limited to, posting content that is offensive, obscene, threatening, defamatory, or that infringes on the rights of others.
                            </div>
                            <div>
                                <span className='font-semibold'>Site Integrity:</span> You agree not to engage in activities that could damage, disable, overburden, or impair the functionality of our site, including but not limited to hacking, distributing malware, or other forms of cyberattacks.
                            </div>
                        </div>
                    </div>
                    <div id='liability-disclaimer'>
                        <div className='text-3xl font-semibold mb-4'>3. Liability Disclaimer</div>
                        <div className='text-lg'>
                            <div className='mb-4'>
                                <span className='font-semibold'>"As Is" Basis:</span> The content and services provided on our site are offered on an "as is" and "as available" basis, without warranties of any kind, either express or implied.
                            </div>
                            <div className='mb-4'>
                                <span className='font-semibold'>Limitations:</span> We are not responsible for any errors or omissions in the content of our site or for any loss or damage resulting from the use of our site. We do not guarantee that our site will be available at all times or that it will be free from errors or viruses.
                            </div>
                            <div>
                                <span className='font-semibold'>Third-Party Content:</span> We are not responsible for any third-party content or links that may appear on our site. Such content does not necessarily reflect our views, and we disclaim all liability associated with it.
                            </div>
                        </div>
                    </div>
                    <div id='changes-to-terms'>
                        <div className='text-3xl font-semibold mb-4'>4. Changes to These Terms</div>
                        <div className='text-lg'>
                            <div className='mb-4'>
                                <span className='font-semibold'>Updates:</span> We may update these Terms of Use from time to time. We will notify you of any material changes by posting the updated terms on this page. If the changes are significant, we will provide a more prominent notice (such as an email notification).
                            </div>
                            <div>
                                <span className='font-semibold'>Review:</span> You are advised to review these Terms of Use periodically for any changes. Continued use of the site after changes constitutes your acceptance of the revised terms.
                            </div>
                        </div>
                    </div>
                    <div id='governing-law'>
                        <div className='text-3xl font-semibold mb-4'>5. Governing Law and Dispute Resolution</div>
                        <div className='text-lg'>
                            <div className='mb-4'>
                                <span className='font-semibold'>Governing Law:</span> These Terms of Use are governed by and construed in accordance with the laws of [Your Country/State].
                            </div>
                            <div>
                                <span className='font-semibold'>Dispute Resolution:</span> Any disputes arising out of or related to these Terms of Use or your use of the site will be subject to the exclusive jurisdiction of the courts of [Your Country/State].
                            </div>
                        </div>
                    </div>
                    <div id='termination'>
                        <div className='text-3xl font-semibold mb-4'>6. Termination</div>
                        <div className='text-lg'>
                            <div className='mb-4'>
                                <span className='font-semibold'>Termination Rights:</span> We reserve the right to terminate or suspend your access to our site at our sole discretion, without notice, for any reason, including violation of these Terms of Use.
                            </div>
                            <div>
                                <span className='font-semibold'>Effect of Termination:</span> Upon termination, your right to use the site will cease immediately, and any provisions that by their nature should survive termination will continue to apply.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='flex-1 hidden sm:block'>
                <div className='text-3xl font-semibold mb-12'>Table of Contents</div>
                <div className='flex flex-col gap-4 text-lg text-black '>
                    <div className='flex'>
                        <div>1. </div>
                        <a className='underline cursor-pointer' href='#intellectual-property'>
                            Intellectual Property
                        </a>
                    </div>
                    <div className='flex'>
                        <div>2. </div>
                        <a className='underline cursor-pointer' href='#user-conduct'>
                            User Conduct
                        </a>
                    </div>
                    <div className='flex'>
                        <div>3. </div>
                        <a className='underline cursor-pointer' href='#liability-disclaimer'>
                            Liability Disclaimer
                        </a>
                    </div>
                    <div className='flex'>
                        <div>4. </div>
                        <a className='underline cursor-pointer' href='#changes-to-terms'>
                            Changes to These Terms
                        </a>
                    </div>
                    <div className='flex'>
                        <div>5. </div>
                        <a className='underline cursor-pointer' href='#governing-law'>
                            Governing Law and Dispute Resolution
                        </a>
                    </div>
                    <div className='flex'>
                        <div>6. </div>
                        <a className='underline cursor-pointer' href='#termination'>
                            Termination
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Content 