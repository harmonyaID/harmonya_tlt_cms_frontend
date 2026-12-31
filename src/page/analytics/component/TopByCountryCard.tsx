import Card from '@/component/card/Card.tsx'
import { People } from 'iconsax-react'
import { TopByCountry } from '@/page/analytics/type/analytics.type.ts'
import { compactNumber } from '@/helper/number.helper.ts'
import { NotAvailable } from '@/component/general/TextDefault.tsx'

const FLAG_URL = 'https://purecatamphetamine.github.io/country-flag-icons/1x1'

const TopByCountryCard = ({ countries }: { countries: TopByCountry[] }) => {
    return (
        <Card title="Top By Country" classNameBlog="h-analytic-card">
            {countries?.length ? (
                <div className="vstack gap-2 overflow-y-auto max-h-400px">
                    {countries.map((item, idx) => (
                        <div
                            key={item.countryCode}
                            className="p-3 rounded-3 bg-neutral-700">
                            <div className="row">
                                <div className="col">
                                    <div className="hstack gap-2">
                                        <p className="fw-bold m-0">
                                            #{idx + 1}
                                        </p>
                                        {item.countryCode && (
                                            <img
                                                src={`${FLAG_URL}/${item.countryCode.toUpperCase()}.svg`}
                                                alt=""
                                                width={20}
                                                height={20}
                                                className="rounded-circle border flex-shrink-0"
                                                onError={(e) => {
                                                    e.currentTarget.style.visibility =
                                                        'hidden'
                                                }}
                                            />
                                        )}
                                        <p className="m-0 text-black">
                                            {item.country} ({item.countryCode})
                                        </p>
                                    </div>
                                </div>
                                <div className="col-md-2">
                                    <div className="hstack gap-1 justify-content-end">
                                        <People size={15} variant="Linear" />
                                        <span>
                                            {compactNumber(item.totalVisitors)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <NotAvailable />
            )}
        </Card>
    )
}
export default TopByCountryCard
