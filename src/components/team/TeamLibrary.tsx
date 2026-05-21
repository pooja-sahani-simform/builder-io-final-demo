const LibraryIcon = () => (
  <svg
    className="inline-block align-middle mx-1"
    width="19"
    height="14"
    viewBox="0 0 19 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <mask id="library-icon-mask" fill="white">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M13.7058 0C9.75843 0 9.26067 2.25 9.26067 2.25C9.26067 2.25 8.76291 0 4.81555 0C0.868188 0 0 2.25 0 2.25V11.44H1.62062C3.12709 10.4215 5.88201 10.4702 7.49159 11.3356C8.29113 11.7655 8.91091 12.4046 9.26067 13.16C9.61234 12.4065 10.2329 11.7695 11.0323 11.3415C12.6429 10.4791 15.3956 10.4324 16.9007 11.45H18.5213V2.25C18.5213 2.25 17.6532 0 13.7058 0Z"
      />
    </mask>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M13.7058 0C9.75843 0 9.26067 2.25 9.26067 2.25C9.26067 2.25 8.76291 0 4.81555 0C0.868188 0 0 2.25 0 2.25V11.44H1.62062C3.12709 10.4215 5.88201 10.4702 7.49159 11.3356C8.29113 11.7655 8.91091 12.4046 9.26067 13.16C9.61234 12.4065 10.2329 11.7695 11.0323 11.3415C12.6429 10.4791 15.3956 10.4324 16.9007 11.45H18.5213V2.25C18.5213 2.25 17.6532 0 13.7058 0Z"
      fill="none"
      stroke="black"
      strokeWidth="1"
      mask="url(#library-icon-mask)"
    />
    <path d="M9.26074 2.25V13.16" stroke="black" strokeWidth="1" />
  </svg>
)

export function TeamLibrary() {
  return (
    <section className="bg-[#FAFAFA] w-full">
      <div className="px-8 py-8 max-w-[685px] mx-auto">
        <h2 className="text-[20px] font-bold leading-8 tracking-[-0.34px] text-black font-[Inter,system-ui,sans-serif] m-0 mb-0 text-left">
          Using your Team Content
        </h2>

        <p className="text-[11px] leading-4 tracking-[0.055px] mt-5 mb-7 font-[Inter,system-ui,sans-serif]" style={{color: 'rgba(208, 2, 27, 1)'}}>
          To use styles and components from Team Libraries, click on
          <LibraryIcon />
          in the Assets panel in any of your files. Toggle on the ones you want to use in your design.
        </p>

        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/4d1bc6666d821eae0976fc5e475f672a09b7ce3b?width=1242"
          alt="Team Libraries panel showing Acme Team Library and iOS 14 library options with toggle controls"
          className="w-full max-w-[621px] h-auto rounded-lg shadow-sm"
          width={621}
          height={332}
          loading="lazy"
        />
      </div>
    </section>
  )
}
