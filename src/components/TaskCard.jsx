import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Edit, Trash2, Calendar, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';

export const TaskCard = ({ task, onEdit, onDelete, onToggleComplete, viewMode }) => {
  const priorityColors = {
    High: 'text-destructive border-destructive/50 bg-destructive/10',
    Medium: 'text-orange-500 border-orange-500/50 bg-orange-500/10',
    Low: 'text-green-500 border-green-500/50 bg-green-500/10',
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;

  if (viewMode === 'list') {
    return (
      <Card
        className={`transition-all hover:shadow-lg animate-scale-in ${
          task.completed ? 'opacity-60' : ''
        } ${isOverdue ? 'border-destructive/40 ring-1 ring-destructive/30' : ''}`}
      >
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <Checkbox
              checked={task.completed}
              onCheckedChange={() => onToggleComplete(task._id || task.id, task.completed)}
              className="hover-scale"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className={`font-semibold ${task.completed ? 'line-through' : ''}`}>
                  {task.title}
                </h3>
                <span className={`text-xs px-2 py-1 rounded-full border ${priorityColors[task.priority]}`}>
                  {task.priority}
                </span>
              </div>
              {task.description && (
                <p className="text-sm text-muted-foreground mt-1 truncate">
                  {task.description}
                </p>
              )}
            </div>
            {task.dueDate && (
              <div className={`flex items-center gap-1 text-sm ${isOverdue ? 'text-destructive' : 'text-muted-foreground'}`}>
                {isOverdue && <AlertCircle className="h-4 w-4" />}
                <Calendar className="h-4 w-4" />
                <span>{format(new Date(task.dueDate), 'MMM d')}</span>
              </div>
            )}
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onEdit(task)}
                className="hover-scale"
              >
                <Edit className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(task._id || task.id)}
                className="hover-scale text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      className={`transition-all hover:shadow-lg animate-scale-in ${
        task.completed ? 'opacity-60' : ''
      } ${isOverdue ? 'border-destructive/40 ring-1 ring-destructive/30' : ''}`}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 flex-1 min-w-0">
            <Checkbox
              checked={task.completed}
              onCheckedChange={() => onToggleComplete(task._id || task.id, task.completed)}
              className="mt-1 hover-scale"
            />
            <div className="flex-1 min-w-0">
              <CardTitle className={`text-lg ${task.completed ? 'line-through' : ''}`}>
                {task.title}
              </CardTitle>
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <span className={`text-xs px-2 py-1 rounded-full border ${priorityColors[task.priority]}`}>
                  {task.priority}
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onEdit(task)}
              className="hover-scale h-8 w-8"
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(task._id || task.id)}
              className="hover-scale h-8 w-8 text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {task.description && (
          <CardDescription className="mb-4">{task.description}</CardDescription>
        )}
        {task.dueDate && (
          <div className={`flex items-center gap-2 text-sm ${isOverdue ? 'text-destructive' : 'text-muted-foreground'}`}>
            {isOverdue && <AlertCircle className="h-4 w-4" />}
            <Calendar className="h-4 w-4" />
            <span>Due: {format(new Date(task.dueDate), 'MMM d, yyyy')}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

