import { BookOpenIcon } from './Icons';

/**
 * Empty State Component - Modern 3D Design
 */
export default function EmptyState({ 
  icon: Icon = BookOpenIcon,
  title = 'No data',
  description = '',
  action = null
}) {
  return (
    <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center mb-3 shadow-sm">
        <Icon className="w-5 h-5 text-gray-400" />
      </div>
      <h3 className="text-sm font-semibold text-gray-700 mb-1">{title}</h3>
      {description && (
        <p className="text-xxs text-gray-500 max-w-xs mb-4">{description}</p>
      )}
      {action}
    </div>
  );
}
