import { AlertTriangle, Bell, Package, Users } from 'lucide-react'

const InfoCard = () => {
  const statsData = [
    { title: 'Active Disasters', value: '12', icon: AlertTriangle, trend: 'up', color: 'text-red-600', bgColor: 'bg-red-100' },
    { title: 'Available Resources', value: '2,847', icon: Package, trend: 'down', color: 'text-blue-600', bgColor: 'bg-blue-100' },
    { title: 'Active Volunteers', value: '436', icon: Users, trend: 'up', color: 'text-green-600', bgColor: 'bg-green-100' },
    { title: 'Active Alerts', value: '8', icon: Bell, trend: 'up', color: 'text-orange-600', bgColor: 'bg-orange-100' },
  ];

  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {statsData.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="flex items-center justify-between p-6 bg-white shadow-md rounded-2xl hover:shadow-xl transition duration-300"
          >
            <div>
              <h3 className="text-gray-600 text-sm font-medium">{stat.title}</h3>
              <p className="text-2xl font-normal text-gray-800 mt-1">{stat.value}</p>
              {/* <div className="flex items-center mt-2 text-sm">
                {stat.trend === 'up' ? (
                  <ArrowUpRight className={`w-4 h-4 ${stat.color}`} />
                ) : (
                  <ArrowDownRight className={`w-4 h-4 ${stat.color}`} />
                )}
                <span className={`${stat.color} ml-1`}>
                  {stat.trend === 'up' ? 'Increasing' : 'Decreasing'}
                </span>
              </div> */}
            </div>
            <div className={`p-3 rounded-full ${stat.bgColor}`}>
              <Icon className={`w-6 h-6 ${stat.color}`} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default InfoCard
