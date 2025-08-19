
'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dumbbell, Flame, Flag, TrendingUp, Zap } from 'lucide-react';
import Link from 'next/link';

const metrics = [
    {
        icon: Flame,
        title: 'Calories burned',
        description: 'Based on distance and weight',
        link: '#',
        color: 'text-red-500'
    },
    {
        icon: TrendingUp,
        title: 'Body weight',
        description: 'Input weight weekly to track progress',
        link: '#',
        color: 'text-blue-500'
    },
    {
        icon: Flag,
        title: 'Goals',
        description: 'List of all goals created',
        link: '#',
        color: 'text-green-500'
    },
    {
        icon: Zap,
        title: 'T.U.T',
        description: 'Time under tension',
        link: '#',
        color: 'text-yellow-500'
    }
]

export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col text-white p-6 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Metrics</h1>
        </div>
      </header>
      
      <div className="grid grid-cols-2 gap-4">
        {metrics.map(metric => (
            <Card key={metric.title} className="bg-secondary p-4 rounded-2xl">
                <Link href={metric.link}>
                    <div className={`mb-4 w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 ${metric.color}`}>
                        <metric.icon size={24} />
                    </div>
                    <h3 className="font-bold text-lg">{metric.title}</h3>
                    <p className="text-xs text-muted-foreground">{metric.description}</p>
                </Link>
            </Card>
        ))}
         <Card className="col-span-2 bg-secondary p-4 rounded-2xl">
            <Link href="#">
                <div className="mb-4 w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-purple-500">
                    <Dumbbell size={24} />
                </div>
                <div className="flex justify-between items-center">
                    <div>
                        <h3 className="font-bold text-lg">Form tracking</h3>
                        <p className="text-xs text-muted-foreground">Track your form and technique</p>
                    </div>
                    <span className="text-xs font-semibold text-primary bg-primary/20 px-2 py-1 rounded-full">Coming soon</span>
                </div>
            </Link>
        </Card>
      </div>

    </div>
  );
}
